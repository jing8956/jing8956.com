namespace jing8956.com

#nowarn "20"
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

        let app = builder.Build()

        app.UseStaticFiles()
        app.UseRouting()
        app.UseAuthentication()
        app.UseAuthorization()
        app.MapControllers()
        app.MapHealthChecks("/healthz").RequireHost("*:8080");

        app.MapFallbackToFile("index.html")

        app.Run()

        exitCode
