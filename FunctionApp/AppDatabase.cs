using Microsoft.Azure.Cosmos;
using Microsoft.Azure.Cosmos.Fluent;

namespace FunctionApp;

internal class AppDatabase : Database
{
    private readonly string _environmentName;
    private readonly Database _inner;

    public AppDatabase(string environmentName, Database inner)
    {
        _environmentName = environmentName;
        _inner = inner;
    }

    private string GetContainerId(string id) => $"{_environmentName}|{id}";

    public override string Id => _inner.Id;

    public override CosmosClient Client => _inner.Client;

    public override Task<ClientEncryptionKeyResponse> CreateClientEncryptionKeyAsync(
        ClientEncryptionKeyProperties clientEncryptionKeyProperties,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return _inner.CreateClientEncryptionKeyAsync(clientEncryptionKeyProperties, requestOptions, cancellationToken);
    }

    public override Task<ContainerResponse> CreateContainerAsync(
        ContainerProperties containerProperties, ThroughputProperties throughputProperties,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        containerProperties.Id = GetContainerId(containerProperties.Id);
        return _inner.CreateContainerAsync(containerProperties, throughputProperties, requestOptions, cancellationToken);
    }

    public override Task<ContainerResponse> CreateContainerAsync(
        ContainerProperties containerProperties, int? throughput = null,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        containerProperties.Id = GetContainerId(containerProperties.Id);
        return _inner.CreateContainerAsync(containerProperties, throughput, requestOptions, cancellationToken);
    }

    public override Task<ContainerResponse> CreateContainerAsync(
        string id, string partitionKeyPath, int? throughput = null,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return _inner.CreateContainerAsync(GetContainerId(id), partitionKeyPath, throughput, requestOptions, cancellationToken);
    }

    public override Task<ContainerResponse> CreateContainerIfNotExistsAsync(
        ContainerProperties containerProperties, ThroughputProperties throughputProperties,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        containerProperties.Id = GetContainerId(containerProperties.Id);
        return _inner.CreateContainerIfNotExistsAsync(containerProperties, throughputProperties, requestOptions, cancellationToken);
    }

    public override Task<ContainerResponse> CreateContainerIfNotExistsAsync(
        ContainerProperties containerProperties, int? throughput = null,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        containerProperties.Id = GetContainerId(containerProperties.Id);
        return _inner.CreateContainerIfNotExistsAsync(containerProperties, throughput, requestOptions, cancellationToken);
    }

    public override Task<ContainerResponse> CreateContainerIfNotExistsAsync(
        string id, string partitionKeyPath, int? throughput = null,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return _inner.CreateContainerIfNotExistsAsync(GetContainerId(id), partitionKeyPath, throughput, requestOptions, cancellationToken);
    }

    public override Task<ResponseMessage> CreateContainerStreamAsync(
        ContainerProperties containerProperties, ThroughputProperties throughputProperties,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        containerProperties.Id = GetContainerId(containerProperties.Id);
        return _inner.CreateContainerStreamAsync(containerProperties, throughputProperties, requestOptions, cancellationToken);
    }

    public override Task<ResponseMessage> CreateContainerStreamAsync(
        ContainerProperties containerProperties, int? throughput = null,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        containerProperties.Id = GetContainerId(containerProperties.Id);
        return _inner.CreateContainerStreamAsync(containerProperties, throughput, requestOptions, cancellationToken);
    }

    public override Task<UserResponse> CreateUserAsync(string id,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return _inner.CreateUserAsync(id, requestOptions, cancellationToken);
    }

    public override ContainerBuilder DefineContainer(string name, string partitionKeyPath)
    {
        return _inner.DefineContainer(GetContainerId(name), partitionKeyPath);
    }

    public override Task<DatabaseResponse> DeleteAsync(
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return _inner.DeleteAsync(requestOptions, cancellationToken);
    }

    public override Task<ResponseMessage> DeleteStreamAsync(
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return _inner.DeleteStreamAsync(requestOptions, cancellationToken);
    }

    public override ClientEncryptionKey GetClientEncryptionKey(string id)
    {
        return _inner.GetClientEncryptionKey(id);
    }

    public override FeedIterator<ClientEncryptionKeyProperties> GetClientEncryptionKeyQueryIterator(
        QueryDefinition queryDefinition, string? continuationToken = null, QueryRequestOptions? requestOptions = null)
    {
        return _inner.GetClientEncryptionKeyQueryIterator(queryDefinition, continuationToken, requestOptions);
    }

    public override Container GetContainer(string id)
    {
        return _inner.GetContainer(GetContainerId(id));
    }

    public override FeedIterator<T> GetContainerQueryIterator<T>(
        QueryDefinition queryDefinition, string? continuationToken = null, QueryRequestOptions? requestOptions = null)
    {
        return _inner.GetContainerQueryIterator<T>(queryDefinition, continuationToken, requestOptions);
    }

    public override FeedIterator<T> GetContainerQueryIterator<T>(
        string? queryText = null, string? continuationToken = null, QueryRequestOptions? requestOptions = null)
    {
        return _inner.GetContainerQueryIterator<T>(queryText, continuationToken, requestOptions);
    }

    public override FeedIterator GetContainerQueryStreamIterator(
        QueryDefinition queryDefinition, string? continuationToken = null, QueryRequestOptions? requestOptions = null)
    {
        return _inner.GetContainerQueryStreamIterator(queryDefinition, continuationToken, requestOptions);
    }

    public override FeedIterator GetContainerQueryStreamIterator(
        string? queryText = null, string? continuationToken = null, QueryRequestOptions? requestOptions = null)
    {
        return _inner.GetContainerQueryStreamIterator(queryText, continuationToken, requestOptions);
    }

    public override User GetUser(string id)
    {
        return _inner.GetUser(id);
    }

    public override FeedIterator<T> GetUserQueryIterator<T>(string? queryText = null,
        string? continuationToken = null, QueryRequestOptions? requestOptions = null)
    {
        return _inner.GetUserQueryIterator<T>(queryText, continuationToken, requestOptions);
    }

    public override FeedIterator<T> GetUserQueryIterator<T>(QueryDefinition queryDefinition,
        string? continuationToken = null, QueryRequestOptions? requestOptions = null)
    {
        return _inner.GetUserQueryIterator<T>(queryDefinition, continuationToken, requestOptions);
    }

    public override Task<DatabaseResponse> ReadAsync(
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return _inner.ReadAsync(requestOptions, cancellationToken);
    }

    public override Task<ResponseMessage> ReadStreamAsync(
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return _inner.ReadStreamAsync(requestOptions, cancellationToken);
    }

    public override Task<int?> ReadThroughputAsync(CancellationToken cancellationToken = default)
    {
        return _inner.ReadThroughputAsync(cancellationToken);
    }

    public override Task<ThroughputResponse> ReadThroughputAsync(
        RequestOptions requestOptions, CancellationToken cancellationToken = default)
    {
        return _inner.ReadThroughputAsync(requestOptions, cancellationToken);
    }

    public override Task<ThroughputResponse> ReplaceThroughputAsync(ThroughputProperties throughputProperties,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return _inner.ReplaceThroughputAsync(throughputProperties, requestOptions, cancellationToken);
    }

    public override Task<ThroughputResponse> ReplaceThroughputAsync(int throughput,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return _inner.ReplaceThroughputAsync(throughput, requestOptions, cancellationToken);
    }

    public override Task<UserResponse> UpsertUserAsync(string id,
        RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return _inner.UpsertUserAsync(id, requestOptions, cancellationToken);
    }
}
