#See https://aka.ms/customizecontainer to learn how to customize your debug container and how Visual Studio uses this Dockerfile to build your images for faster debugging.

FROM mcr.microsoft.com/dotnet/aspnet:7.0 AS base
WORKDIR /app
EXPOSE 80

FROM mcr.microsoft.com/dotnet/sdk:7.0 AS build
WORKDIR /src
COPY ["WebApi/WebApi.fsproj", "WebApi/"]
COPY ["WebApi.Data/WebApi.Data.csproj", "WebApi.Data/"]
RUN dotnet restore "WebApi/WebApi.fsproj" -r linux-x64
COPY . .
WORKDIR "/src/WebApi"
RUN dotnet build "WebApi.fsproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "WebApi.fsproj" -c Release -o /app/publish /p:UseAppHost=false

ENV PATH $PATH:/root/.dotnet/tools
RUN dotnet tool install -g dotnet-ef
RUN dotnet ef migrations bundle -s . -p ../WebApi.Data --configuration Release -o /app/publish/efbundle

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "WebApi.dll"]