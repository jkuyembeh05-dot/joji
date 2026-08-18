namespace Api.Models;

public record Movie
{
    public required string Id { get; init; }
    public required string Title { get; init; }
    public string? Description { get; init; }
    public string? Genre { get; init; }
    public int? Year { get; init; }
    public string? PosterUrl { get; init; }
    public long SizeBytes { get; init; }
    public required string StreamUrl { get; init; }
}

public record MovieMetadata
{
    public string? Title { get; init; }
    public string? Description { get; init; }
    public string? Genre { get; init; }
    public int? Year { get; init; }
    public string? PosterUrl { get; init; }
}
