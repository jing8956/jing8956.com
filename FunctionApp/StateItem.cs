using System.Text.Json;
using System.Text.Json.Serialization;

namespace FunctionApp;

public class StateItem
{
    public required string Id { get; set; }

    [JsonPropertyName("env")]
    public required string Environment { get; set; }

    public JsonElement? Content { get; set; }
}
