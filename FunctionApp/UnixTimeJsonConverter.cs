using System.Text.Json;
using System.Text.Json.Serialization;

namespace FunctionApp;

internal class UnixTimeJsonConverter : JsonConverter<DateTime>
{
    public override DateTime Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
         return DateTime.UnixEpoch + TimeSpan.FromSeconds(reader.GetInt64());
    }

    public override void Write(Utf8JsonWriter writer, DateTime value, JsonSerializerOptions options)
    {
        if (value.Kind != DateTimeKind.Utc)
        {
            throw new JsonException("Only UTC DateTime values are supported.");
        }

        var unixTime = (value.Ticks - DateTime.UnixEpoch.Ticks) / TimeSpan.TicksPerSecond;
        writer.WriteNumberValue(unixTime);
    }
}
