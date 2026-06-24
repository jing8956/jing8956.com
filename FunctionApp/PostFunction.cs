using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Cosmos;
using Microsoft.Azure.Functions.Worker;

namespace FunctionApp;

public class PostFunction
{
    private readonly Container _container;

    public PostFunction(Database database)
    {
        _container = database.GetContainer("Posts");
    }

    [Function("Post_List")]
    public async Task<IActionResult> List(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "posts")] HttpRequest req,
        [FromQuery] int count = 35,
        [FromQuery] int offset = 0,
        CancellationToken cancellationToken = default)
    {
        if (count < 0 || offset < 0)
        {
            return new BadRequestObjectResult("Query parameters 'count' and 'offset' must be non-negative.");
        }

        var queryText = $"SELECT * FROM c ORDER BY c.CreatedAt DESC OFFSET {offset} LIMIT {count}";
        var iterator = _container.GetItemQueryIterator<Post>(new QueryDefinition(queryText));

        var results = new List<Post>();
        while (iterator.HasMoreResults)
        {
            var response = await iterator.ReadNextAsync(cancellationToken);
            results.AddRange(response.Resource);
        }

        return new OkObjectResult(results);
    }

    [Function("Post_Get")]
    public async Task<IActionResult> Get(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "posts/{id}")] HttpRequest req,
        string id, CancellationToken cancellationToken = default)
    {
        try
        {
            var response = await _container.ReadItemAsync<Post>(id, new PartitionKey(id), cancellationToken: cancellationToken);
            return new OkObjectResult(response.Resource);
        }
        catch (CosmosException ex) when (ex.StatusCode == System.Net.HttpStatusCode.NotFound)
        {
            return new NotFoundResult();
        }
    }

    [Function("Post_Save")]
    public async Task<IActionResult> Save(
        [HttpTrigger(AuthorizationLevel.Anonymous, "put", Route = "posts/{id}")] HttpRequest req,
        string id, [FromBody] PostDto body, CancellationToken cancellationToken = default)
    {
        var now = DateTime.UtcNow;
        var post = new Post
        {
            Id = id,
            Title = body.Title,
            Content = body.Content,
            CreatedAt = body.CreatedAt ?? now,
            UpdatedAt = now
        };

        await _container.UpsertItemAsync(post, new PartitionKey(id), cancellationToken: cancellationToken);
        return new NoContentResult();
    }

    [Function("Post_Delete")]
    public async Task<IActionResult> Delete(
        [HttpTrigger(AuthorizationLevel.Anonymous, "delete", Route = "posts/{id}")] HttpRequest req,
        string id, CancellationToken cancellationToken = default)
    {
        try
        {
            await _container.DeleteItemAsync<Post>(id, new PartitionKey(id), cancellationToken: cancellationToken);
            return new NoContentResult();
        }
        catch (CosmosException ex) when (ex.StatusCode == System.Net.HttpStatusCode.NotFound)
        {
            return new NotFoundResult();
        }
    }
}
