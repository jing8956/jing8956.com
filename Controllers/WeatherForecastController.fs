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
        let writer = this.Response.BodyWriter
        let encoding = System.Text.Encoding.UTF8
        let write (s: string) = s |> encoding.GetBytes |> fun a -> a.AsMemory() |>  writer.WriteAsync |> fun t -> t.AsTask() :> Task

        do! write $":scheme: {this.Request.Scheme}\n"
        do! write $":host: {this.Request.Host}\n"
        do! write $":remoteIpAddress: {this.HttpContext.Connection.RemoteIpAddress}\n"
        for kv in this.Request.Headers do do! write $"{kv.Key}: {kv.Value}\n"

        do! writer.FlushAsync().AsTask() :> Task
        do! writer.CompleteAsync().AsTask()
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
