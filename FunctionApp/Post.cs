using System.Text.Json.Serialization;

namespace FunctionApp;

public class Post
{
    public required string Id { get; set; }

    [JsonConverter(typeof(UnixTimeJsonConverter))]
    public required DateTime CreatedAt { get; set; }

    [JsonConverter(typeof(UnixTimeJsonConverter))]
    public required DateTime UpdatedAt { get; set; }

    public required string Title { get; set; }

    public required string Content { get; set; }
}
