using System.Text.Json;

namespace FunctionApp;

public class StateItem
{
    public required string Id { get; set; }

    public JsonElement? Content { get; set; }
}
