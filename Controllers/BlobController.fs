namespace jing8956.com.Controllers

open Microsoft.AspNetCore.Mvc
open Microsoft.Extensions.Logging
open jing8956.com.Services
open Microsoft.Azure.Cosmos

[<ApiController>]
[<Route("api/{id}")>]
type BlobController (factory: ICosmosDbContainerFactory, logger : ILogger<BlobController>) =
    inherit ControllerBase()
    let container = factory.CreateContainer("Blob")

    [<HttpGet>]
    member this.Get(id: string) =
      task {
          match! container.ReadItemAsync<{| Value: obj[] |}>(id, PartitionKey(id)) with
          | response when response.StatusCode = System.Net.HttpStatusCode.NotFound -> return this.NotFound() :> IActionResult
          | response -> return this.Ok(response.Resource.Value)
      }
