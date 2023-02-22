namespace jing8956.com

open System.Net
open Microsoft.AspNetCore.Http

type CloudflareForwardedHeadersMiddleware(next: RequestDelegate) =

    member _.Invoke(context: HttpContext) =
        context.Request.Scheme <- "https"
        context.Connection.RemoteIpAddress <- context.Request.Headers.["Cf-Connecting-Ip"] |> IPAddress.Parse
        next.Invoke(context)
