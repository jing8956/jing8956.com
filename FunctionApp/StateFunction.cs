using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Hosting;

namespace FunctionApp;

public class StateFunction
{
    private readonly IHostEnvironment _environment;

    public StateFunction(IHostEnvironment environment)
    {
        _environment = environment;
    }

    [Function("State_Get")]
    public IActionResult Get(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "state/{key}")] HttpRequest req,
        [FromRoute] string key)
    {
        return new ContentResult() { Content = $"Ok {key}: {_environment.EnvironmentName}" };
    }

    [Function("State_Save")]
    public IActionResult Put(
        [HttpTrigger(AuthorizationLevel.Anonymous, "put", Route = "state/{key}")] HttpRequest req,
        [FromRoute] string key)
    {
        return new ContentResult() { Content = $"Ok {key}: {_environment.EnvironmentName}" };
    }

    [Function("State_Delete")]
    public IActionResult Delete(
        [HttpTrigger(AuthorizationLevel.Anonymous, "delete", Route = "state/{key}")] HttpRequest req,
        [FromRoute] string key)
    {
        return new ContentResult() { Content = $"Ok {key}: {_environment.EnvironmentName}" };
    }
}
