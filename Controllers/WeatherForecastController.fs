namespace jing8956.com.Controllers

open System
open System.Collections.Generic
open System.Linq
open System.Threading.Tasks
open Microsoft.AspNetCore.Mvc
open Microsoft.Extensions.Logging
open jing8956.com
open System.IO

[<ApiController>]
[<Route("api/[controller]")>]
type TestController (logger : ILogger<TestController>) =
    inherit ControllerBase()

    [<HttpGet("headers")>]
    member this.GetHeaders() =
      task {
        this.Response.StatusCode <- 200
        this.Response.Headers.ContentType <- "text/plain; charset=utf-8"
        use body = this.Response.Body
        use writer = new StreamWriter(body, System.Text.Encoding.UTF8, leaveOpen=true)
        do! writer.WriteLineAsync($":scheme: {this.Request.Scheme}")
        do! writer.WriteLineAsync($":host: {this.Request.Host}")
        do! writer.WriteLineAsync($":remoteIpAddress: {this.HttpContext.Connection.RemoteIpAddress}")
        for kv in this.Request.Headers do
          do! writer.WriteLineAsync($"{kv.Key}: {kv.Value}")
        do! writer.FlushAsync()
      }

[<ApiController>]
[<Route("[controller]")>]
type WeatherForecastController (logger : ILogger<WeatherForecastController>) =
    inherit ControllerBase()

    let summaries =
        [|
            "Freezing"
            "Bracing"
            "Chilly"
            "Cool"
            "Mild"
            "Warm"
            "Balmy"
            "Hot"
            "Sweltering"
            "Scorching"
        |]

    [<HttpGet>]
    member _.Get() =
        let rng = System.Random()
        [|
            for index in 0..4 ->
                { Date = DateTime.Now.AddDays(float index)
                  TemperatureC = rng.Next(-20,55)
                  Summary = summaries.[rng.Next(summaries.Length)] }
        |]
