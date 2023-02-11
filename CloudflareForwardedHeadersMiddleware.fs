namespace jing8956.com

open Microsoft.AspNetCore.Http

type CloudflareForwardedHeadersMiddleware(next: RequestDelegate) =

    member _.Invoke(context: HttpContext) =
        // if context.Request.Headers.TryGetValue()
        next.Invoke(context)

