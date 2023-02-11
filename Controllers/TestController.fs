namespace jing8956.com.Controllers

open System
open System.Collections.Generic
open System.Linq
open System.Threading.Tasks
open Microsoft.AspNetCore.Mvc
open Microsoft.Extensions.Logging
open jing8956.com
open System.IO
open System.Text
open Microsoft.FSharp.Core.Printf

[<ApiController>]
[<Route("api/[controller]")>]
type TestController (logger : ILogger<TestController>) =
    inherit ControllerBase()

    [<HttpGet("headers")>]
    member this.GetHeaders() =
      task {
        let sb = new StringBuilder()
        let printfn format = kbprintf (fun() -> sb.Append('\n') |> ignore) sb format

        printfn ":scheme: %s" this.Request.Scheme
        printfn ":host: %O" this.Request.Host
        printfn ":remoteIpAddress: %O" this.HttpContext.Connection.RemoteIpAddress
        for kv in this.Request.Headers do printfn $"{kv.Key}: {kv.Value}"

        return this.Content(sb.ToString(), "text/plain")
      }