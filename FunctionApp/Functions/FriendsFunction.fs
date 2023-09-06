namespace FunctionApp.Functions

open Microsoft.Azure.WebJobs
open Microsoft.Azure.WebJobs.Extensions.Http
open Microsoft.Azure.Cosmos
open Microsoft.Extensions.Logging

type FriendsFunction(cosmosClient: CosmosClient, logger: ILogger<FriendsFunction>) =
    inherit BlobBaseFunction("friends", cosmosClient, logger)

    [<FunctionName("friends")>]
    override _.Get([<HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = null)>] req) = base.Get(req)
