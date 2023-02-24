module Friends

open Microsoft.AspNetCore.Http
open Microsoft.Extensions.Logging
open Microsoft.AspNetCore.Mvc

[<CompiledName("Run")>]
let run (req: HttpRequest) (log: ILogger) =
    task {
        return OkObjectResult("Ok")
    }
