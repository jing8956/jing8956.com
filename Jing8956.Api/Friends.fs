module Friends

open Microsoft.AspNetCore.Http
open Microsoft.Extensions.Logging
open Microsoft.AspNetCore.Mvc
open Microsoft.Azure.WebJobs
open Microsoft.Azure.WebJobs.Extensions.Http

[<CompiledName("Run")>]
[<FunctionName("Friends")>]
let run ([<HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = null)>] req: HttpRequest) (log: ILogger) =
    task {
        return OkObjectResult("Ok")
    }
