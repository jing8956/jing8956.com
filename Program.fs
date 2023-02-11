namespace jing8956.com

open System.Net

#nowarn "20"

open Microsoft.AspNetCore.HttpOverrides
open System
open System.Collections.Generic
open System.IO
open System.Linq
open System.Threading.Tasks
open Microsoft.AspNetCore
open Microsoft.AspNetCore.Builder
open Microsoft.AspNetCore.Hosting
open Microsoft.AspNetCore.HttpsPolicy
open Microsoft.Extensions.Configuration
open Microsoft.Extensions.DependencyInjection
open Microsoft.Extensions.Hosting
open Microsoft.Extensions.Logging
open Microsoft.Identity.Web
open jing8956.com.Services

module Program =
    let exitCode = 0

    [<EntryPoint>]
    let main args =

        let builder = WebApplication.CreateBuilder(args)
        builder.Services.AddSingleton<ICosmosDbContainerFactory, CosmosDbContainerFactory>()

        builder.Services.AddApplicationInsightsTelemetry()
        builder.Services.AddMicrosoftIdentityWebApiAuthentication(builder.Configuration, "AzureAd") 
        builder.Services.AddResponseCaching()
        builder.Services.AddControllers()

        builder.Services.AddHttpClient()
        builder.Services.AddHealthChecks()

        builder.Services.AddCors(fun options ->
            options.AddDefaultPolicy(fun policy -> policy.WithOrigins("https://www.jing8956.com") |> ignore)
        )
        builder.Services.Configure(fun (options: ForwardedHeadersOptions) ->
            options.ForwardLimit <- 2
            options.KnownNetworks.Add(IPNetwork(IPAddress.Parse("::"), 0)) |> ignore
        )

        let app = builder.Build()

        // app.UseMiddleware<CloudflareForwardedHeadersMiddleware>()
        app.UseForwardedHeaders()

        if builder.Environment.IsProduction() |> not then app.UseStaticFiles() |> ignore
        app.UseRouting()
        if builder.Environment.IsProduction() then app.UseCors() |> ignore
        app.UseAuthentication()
        app.UseAuthorization()
        app.MapControllers()
        app.MapHealthChecks("/healthz");

        if builder.Environment.IsProduction() |> not then app.MapFallbackToFile("index.html") |> ignore

        app.Run()

        exitCode
