namespace jing8956.com.Services

open System.IO
open System.Net.Http
open System.Text.Json
open Microsoft.Azure.Cosmos
open Microsoft.Extensions.Configuration
open Azure.Identity
open Azure.Core.Serialization

type private JsonCosmosSerializer() =
    inherit CosmosSerializer()
    let options = JsonSerializerOptions(JsonSerializerDefaults.Web)
    override _.FromStream<'T>(stream) =
        using stream (fun stream ->
          if stream.CanSeek && stream.Length = 0 then Unchecked.defaultof<'T> else
          if typeof<Stream>.IsAssignableFrom(typeof<'T>) then unbox stream else
          JsonSerializer.Deserialize<'T>(stream, options))
    override _.ToStream(input) = new MemoryStream(JsonSerializer.SerializeToUtf8Bytes(input, options))

type ICosmosDbContainerFactory = abstract CreateContainer: containerName: string -> Container
type CosmosDbContainerFactory(httpClientFactory: IHttpClientFactory, configuration: IConfiguration) =

    let databaseName = configuration.GetValue<string>("AZURE_COSMOS_DATABASENAME")
    let dbClient =
        let options = new CosmosClientOptions()
        options.Serializer <- JsonCosmosSerializer()
        options.HttpClientFactory <- System.Func<HttpClient>(httpClientFactory.CreateClient)

        let tryCreateClientByManagedIdentity() =
            let accountEndpoint = configuration.GetValue<string>("AZURE_COSMOS_RESOURCEENDPOINT")
            let credential = DefaultAzureCredential()
            if accountEndpoint = null then None else Some(new CosmosClient(accountEndpoint, credential, options))
        let tryCreateClientByConnectionString() =
            let connectionString = configuration.GetValue<string>("AZURE_COSMOS_CONNECTIONSTRING")
            if connectionString = null then None else Some(new CosmosClient(connectionString, options))

        seq {
            tryCreateClientByManagedIdentity
            tryCreateClientByConnectionString
        }
        |> Seq.tryPick (fun f -> f())
        |> Option.defaultWith (fun() -> failwith "Can not create CosmosClient because AZURE_COSMOS_CONNECTIONSTRING and AZURE_COSMOS_RESOURCEENDPOINT not set.")
    
    interface ICosmosDbContainerFactory with member _.CreateContainer(containerName) = dbClient.GetContainer(databaseName, containerName)
