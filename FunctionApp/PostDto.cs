using System.Text.Json.Serialization;

namespace FunctionApp;

public class PostDto
{
    [JsonConverter(typeof(UnixTimeJsonConverter))]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public DateTime? CreatedAt { get; set; }

    public required string Title { get; set; }

    public required string Content { get; set; }
}
