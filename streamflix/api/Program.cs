using Api.Services;
using Microsoft.AspNetCore.Http.Features;

var builder = WebApplication.CreateBuilder(args);

builder.WebHost.ConfigureKestrel(options => options.Limits.MaxRequestBodySize = null);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddSingleton<MovieLibrary>();
builder.Services.Configure<FormOptions>(options => options.MultipartBodyLengthLimit = long.MaxValue);
builder.Services.AddCors(options => options.AddDefaultPolicy(policy => policy
    .WithOrigins(builder.Configuration.GetSection("Streamflix:AllowedOrigins").Get<string[]>()
                 ?? ["http://localhost:5173"])
    .AllowAnyHeader()
    .AllowAnyMethod()
    .WithExposedHeaders("Content-Range", "Accept-Ranges", "Content-Length")));

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors();

var movies = app.MapGroup("/api/movies");

movies.MapGet("/", (MovieLibrary library) => library.GetMovies());

movies.MapGet("/{id}", (string id, MovieLibrary library) =>
    library.GetMovie(id) is { } movie ? Results.Ok(movie) : Results.NotFound());

// Byte-range enabled so the browser can seek and buffer progressively.
movies.MapGet("/{id}/stream", (string id, MovieLibrary library) =>
{
    if (library.ResolveFile(id) is not { } path)
    {
        return Results.NotFound();
    }

    return Results.File(path, MovieLibrary.ContentTypeFor(path), enableRangeProcessing: true);
});

movies.MapGet("/{id}/poster", (string id, MovieLibrary library) =>
{
    if (library.ResolvePoster(id) is not { } poster)
    {
        return Results.NotFound();
    }

    var contentType = Path.GetExtension(poster).ToLowerInvariant() switch
    {
        ".png" => "image/png",
        ".webp" => "image/webp",
        _ => "image/jpeg",
    };
    return Results.File(poster, contentType);
});

movies.MapPost("/", async (IFormFile file, MovieLibrary library, CancellationToken cancellationToken) =>
{
    try
    {
        var movie = await library.SaveAsync(file, cancellationToken);
        return Results.Created($"/api/movies/{Uri.EscapeDataString(movie.Id)}", movie);
    }
    catch (ArgumentException exception)
    {
        return Results.BadRequest(new { error = exception.Message });
    }
})
.DisableAntiforgery();

app.MapGet("/api/health", (MovieLibrary library) => new
{
    status = "ok",
    mediaRoot = library.MediaRoot,
    titles = library.GetMovies().Count,
});

app.Run();
