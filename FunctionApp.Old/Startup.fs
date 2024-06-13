namespace FunctionApp

open Microsoft.Azure.Functions.Extensions.DependencyInjection
open Microsoft.Extensions.Configuration
open Microsoft.Extensions.DependencyInjection
open Microsoft.Azure.Cosmos

type Startup() =
    inherit FunctionsStartup()

    override _.Configure(builder: IFunctionsHostBuilder) =
        builder.Services.AddSingleton<CosmosClient>(fun (s: System.IServiceProvider) ->
            let configuration = s.GetRequiredService<IConfiguration>()
            let connectionString = configuration.GetValue("DATABASE_CONNECTION_STRING")
            new CosmosClient(connectionString)
        ) |> ignore

module private StartupAssemblyAttribute =
    [<assembly: FunctionsStartup(typeof<Startup>)>]
    do()

