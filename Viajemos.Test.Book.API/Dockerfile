FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY . .
RUN dotnet publish Viajemos.Test.Book.API/Viajemos.Test.Book.API.csproj \
    --configuration Release --output /app/publish \
    -p:GenerateDocumentationFile=true \
    -p:DocumentationFile=/app/publish/Viajemos.Test.Book.API.xml

FROM mcr.microsoft.com/dotnet/aspnet:3.1
WORKDIR /app
COPY --from=build /app/publish .
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
ENTRYPOINT ["dotnet", "Viajemos.Test.Book.API.dll"]
