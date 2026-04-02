using System.Net;
using System.Text.Json;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Cosmos;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Hosting;
using FromBodyAttribute = Microsoft.Azure.Functions.Worker.Http.FromBodyAttribute;

namespace FunctionApp;

public class StateFunction
{
    private readonly IHostEnvironment _environment;
    private readonly Container _container;

    public StateFunction(IHostEnvironment environment, Database database)
    {
        _environment = environment;
        _container = database.GetContainer("State");
    }

    private string PartitionKeyValue => _environment.IsProduction() ? "" : _environment.EnvironmentName;

    private PartitionKey PartitionKey => new(PartitionKeyValue);

    [Function("State_Get")]
    public async Task<IActionResult> Get(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "state/{key}")] HttpRequest req,
        string key, CancellationToken cancellationToken = default)
    {
        try
        {
            var response = await _container.ReadItemAsync<StateItem>(key, PartitionKey,
                cancellationToken: cancellationToken);
            var item = response.Resource;
            return new OkObjectResult(item.Content);
        }
        catch (CosmosException ex) when (ex.StatusCode == HttpStatusCode.NotFound)
        {
            return new NotFoundResult();
        }

    }

    [Function("State_Save")]
    public async Task<IActionResult> Put(
        [HttpTrigger(AuthorizationLevel.Anonymous, "put", Route = "state/{key}")] HttpRequest req,
        string key, [FromBody] JsonElement body, CancellationToken cancellationToken = default)
    {
        var env = PartitionKeyValue;
        var item = new StateItem
        {
            Id = key,
            Environment = env,
            Content = body
        };

        await _container.UpsertItemAsync(item, new PartitionKey(env),
            cancellationToken: cancellationToken);
        return new NoContentResult();
    }
    
    [Function("State_Delete")]
    public async Task<IActionResult> Delete(
        [HttpTrigger(AuthorizationLevel.Anonymous, "delete", Route = "state/{key}")] HttpRequest req,
        string key, CancellationToken cancellationToken = default)
    {
        try
        {
            await _container.DeleteItemAsync<StateItem>(key, PartitionKey,
                cancellationToken: cancellationToken);
            return new NoContentResult();
        }
        catch (CosmosException ex) when (ex.StatusCode == HttpStatusCode.NotFound)
        {
            return new NotFoundResult();
        }
    }
}
