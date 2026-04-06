using Azure.Monitor.OpenTelemetry.Exporter;
using Microsoft.Azure.Functions.Worker.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using OpenTelemetry.Trace;
using Microsoft.Azure.Functions.Worker.OpenTelemetry;
using Microsoft.Extensions.Configuration;
using Microsoft.Azure.Cosmos;
using System.Text.Json;
using FunctionApp;

var builder = FunctionsApplication.CreateBuilder(args);

builder.ConfigureFunctionsWebApplication();

builder.Logging.AddOpenTelemetry(static logging =>
{
    logging.IncludeFormattedMessage = true;
    logging.IncludeScopes = true;
});

builder.Services.AddOpenTelemetry()
    .WithTracing(static tracing =>
    {
        tracing.AddHttpClientInstrumentation();
    });

builder.Services.AddOpenTelemetry().UseAzureMonitorExporter();
builder.Services.AddOpenTelemetry().UseFunctionsWorkerDefaults();

builder.Services.AddHttpClient();
builder.Services.AddSingleton(static provider =>
{
    var configuration = provider.GetRequiredService<IConfiguration>();
    var connectionString = configuration.GetValue<string>("AZURE_COSMOS_CONNECTIONSTRING");

    var options = new CosmosClientOptions()
    {
        HttpClientFactory = provider.GetRequiredService<IHttpClientFactory>().CreateClient,
        UseSystemTextJsonSerializerWithOptions = JsonSerializerOptions.Web
    };
    return new CosmosClient(connectionString, options);
});
builder.Services.AddSingleton(static provider => {
    var cosmos = provider.GetRequiredService<CosmosClient>();
    var database = cosmos.GetDatabase("jing8956");

    var environment = provider.GetRequiredService<IHostEnvironment>();
    if (!environment.IsProduction())
    {
        var environmentName = environment.EnvironmentName;
        return new AppDatabase(environmentName, database);
    }

    return database;
});

builder.Build().Run();
