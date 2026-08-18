using System.Text.Json;
using Api.Models;

namespace Api.Services;

/// <summary>
/// Catalog backed by the media directory on disk: every video file dropped in
/// becomes a streamable title, optionally enriched by a sidecar metadata file.
/// </summary>
public class MovieLibrary
{
    private static readonly string[] VideoExtensions = [".mp4", ".webm", ".m4v", ".mov", ".mkv", ".ogv"];

    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);

    private readonly string _mediaRoot;
    private readonly ILogger<MovieLibrary> _logger;

    public MovieLibrary(IConfiguration configuration, IWebHostEnvironment environment, ILogger<MovieLibrary> logger)
    {
        _logger = logger;
        var configured = configuration["Streamflix:MediaRoot"] ?? "media";
        _mediaRoot = Path.IsPathRooted(configured)
            ? configured
            : Path.Combine(environment.ContentRootPath, configured);
        Directory.CreateDirectory(_mediaRoot);
    }

    public string MediaRoot => _mediaRoot;

    public IReadOnlyList<Movie> GetMovies() =>
        Directory.EnumerateFiles(_mediaRoot)
            .Where(path => VideoExtensions.Contains(Path.GetExtension(path).ToLowerInvariant()))
            .OrderBy(path => Path.GetFileName(path), StringComparer.OrdinalIgnoreCase)
            .Select(ToMovie)
            .ToList();

    public Movie? GetMovie(string id) =>
        ResolveFile(id) is { } path ? ToMovie(path) : null;

    /// <summary>
    /// Maps a public id back to a file inside the media root, rejecting traversal.
    /// </summary>
    public string? ResolveFile(string id)
    {
        if (string.IsNullOrWhiteSpace(id) || id.Contains("..") || Path.IsPathRooted(id))
        {
            return null;
        }

        var candidate = Path.GetFullPath(Path.Combine(_mediaRoot, id));
        var root = Path.GetFullPath(_mediaRoot) + Path.DirectorySeparatorChar;
        if (!candidate.StartsWith(root, StringComparison.Ordinal))
        {
            return null;
        }

        return File.Exists(candidate) ? candidate : null;
    }

    public async Task<Movie> SaveAsync(IFormFile file, CancellationToken cancellationToken)
    {
        var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (!VideoExtensions.Contains(extension))
        {
            throw new ArgumentException($"Unsupported video type '{extension}'.", nameof(file));
        }

        var safeName = Path.GetFileName(file.FileName);
        var target = Path.Combine(_mediaRoot, safeName);
        var stem = Path.GetFileNameWithoutExtension(safeName);
        var attempt = 1;
        while (File.Exists(target))
        {
            target = Path.Combine(_mediaRoot, $"{stem}-{attempt++}{extension}");
        }

        await using (var destination = File.Create(target))
        {
            await file.CopyToAsync(destination, cancellationToken);
        }

        _logger.LogInformation("Stored upload {File}", Path.GetFileName(target));
        return ToMovie(target);
    }

    public static string ContentTypeFor(string path) => Path.GetExtension(path).ToLowerInvariant() switch
    {
        ".webm" => "video/webm",
        ".ogv" => "video/ogg",
        ".mkv" => "video/x-matroska",
        ".mov" => "video/quicktime",
        _ => "video/mp4",
    };

    private Movie ToMovie(string path)
    {
        var id = Path.GetFileName(path);
        var info = new FileInfo(path);
        var metadata = ReadMetadata(path);

        return new Movie
        {
            Id = id,
            Title = metadata?.Title ?? PrettifyName(Path.GetFileNameWithoutExtension(path)),
            Description = metadata?.Description,
            Genre = metadata?.Genre,
            Year = metadata?.Year,
            PosterUrl = metadata?.PosterUrl ?? FindPoster(path),
            SizeBytes = info.Length,
            StreamUrl = $"/api/movies/{Uri.EscapeDataString(id)}/stream",
        };
    }

    private MovieMetadata? ReadMetadata(string path)
    {
        var sidecar = Path.ChangeExtension(path, ".json");
        if (!File.Exists(sidecar))
        {
            return null;
        }

        try
        {
            return JsonSerializer.Deserialize<MovieMetadata>(File.ReadAllText(sidecar), JsonOptions);
        }
        catch (JsonException exception)
        {
            _logger.LogWarning(exception, "Ignoring malformed metadata file {File}", Path.GetFileName(sidecar));
            return null;
        }
    }

    private string? FindPoster(string path)
    {
        foreach (var extension in new[] { ".jpg", ".jpeg", ".png", ".webp" })
        {
            var poster = Path.ChangeExtension(path, extension);
            if (File.Exists(poster))
            {
                return $"/api/movies/{Uri.EscapeDataString(Path.GetFileName(path))}/poster";
            }
        }

        return null;
    }

    public string? ResolvePoster(string id)
    {
        if (ResolveFile(id) is not { } path)
        {
            return null;
        }

        foreach (var extension in new[] { ".jpg", ".jpeg", ".png", ".webp" })
        {
            var poster = Path.ChangeExtension(path, extension);
            if (File.Exists(poster))
            {
                return poster;
            }
        }

        return null;
    }

    private static string PrettifyName(string stem) =>
        string.Join(' ', stem.Replace('_', ' ').Replace('.', ' ').Replace('-', ' ')
            .Split(' ', StringSplitOptions.RemoveEmptyEntries));
}
