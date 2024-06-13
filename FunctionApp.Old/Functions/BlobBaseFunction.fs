namespace FunctionApp.Functions

open System.Threading.Tasks
open Microsoft.AspNetCore.Mvc
open Microsoft.AspNetCore.Http
open Microsoft.Azure.Cosmos
open Microsoft.Extensions.Logging

type BlobItem =
    {
        Id: string
        Value: obj
    }

[<AbstractClass>]
type BlobBaseFunction(id: string, cosmosClient: CosmosClient, logger: ILogger) =
    let container = cosmosClient.GetContainer("jing8956", "Blob")
    
    abstract Get: req: HttpRequest -> Task<IActionResult>
    default _.Get(_: HttpRequest) = 
        task {
            let! blob = container.ReadItemAsync<BlobItem>(id, id |> PartitionKey)
            logger.LogInformation("RequestCharge: {RequestCharge}", blob.RequestCharge)
            return OkObjectResult(blob.Resource.Value) :> IActionResult
        }
