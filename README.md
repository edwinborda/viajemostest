# Viajemos Test

Viajemos Test is a book administration application for browsing and creating
books and publishers, and browsing authors. It combines a Next.js frontend,
an API gateway, a book administration service, and a SQL Server database.

## Architecture diagram

```mermaid
flowchart LR
    User["User / browser"]

    subgraph Frontend["Frontend — Next.js"]
        UI["Pages and React components"]
        UseCases["Application use cases"]
        Client["Server-side HTTP client"]
        UI --> UseCases --> Client
    end

    Gateway["API Gateway<br/>Ocelot"]

    subgraph Backend["Book API — ASP.NET Core"]
        Controllers["API controllers"]
        Services["Services, models and validators"]
        Repositories["Repositories and Unit of Work"]
        Domain["Domain entities"]
        Controllers --> Services --> Repositories
        Services -.-> Domain
        Repositories -.-> Domain
    end

    Database[("SQL Server")]

    User --> UI
    Client -->|HTTP| Gateway
    Gateway -->|HTTP| Controllers
    Repositories -->|Entity Framework Core| Database
```

The browser interacts with the Next.js application. Server-side pages and
actions call the API gateway, which routes requests to the Book API. The API
uses services and repositories to work with domain entities and persist data
in SQL Server. Books, authors and publishers are managed by the same API.

## Project structure

| Component | Responsibility |
| --- | --- |
| [Web](./Viajemos.Test.Web/) | Next.js routes, presentation components, application use cases, domain interfaces and HTTP client. |
| [API Gateway](./Viajemos.Test.ApiGateway/) | Ocelot gateway that routes requests to the Book API. |
| [Book API](./Viajemos.Test.Book.API/) | REST controllers, services, validation, mapping and database migrations. |
| [Book Domain](./Viajemos.Test.Book.Domain/) | Domain entities, including books, authors and publishers. |
| [Infrastructure](./Viajemos.Test.Infraestructure/) | Entity Framework context, repositories and Unit of Work. |

The frontend separates routing and presentation from application, domain and
infrastructure code. See the [frontend README](./Viajemos.Test.Web/README.md)
for details.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js 14, React 18, TypeScript, PrimeReact, PrimeIcons and Bootstrap 4 |
| API gateway | Ocelot 16 and ASP.NET Core 3.1 |
| Backend | C#, ASP.NET Core 3.1, FluentValidation, AutoMapper and Swashbuckle |
| Data | SQL Server, Entity Framework Core and migrations |
| CI and quality | GitHub Actions, ESLint and TypeScript |

**Note:** .NET Core 3.1 is out of support. The gateway does not configure
authentication or authorization; review security before exposing the services.

## Jenkins image pipeline

The [Jenkinsfile](./Jenkinsfile) checks out the configured repository revision,
builds the Book API, gateway and frontend Docker images for Linux AMD64, and
pushes them to Azure Container Registry (ACR). Images are tagged with the full
Git commit SHA; this pipeline does not deploy them.

Configure a Jenkins Pipeline or Multibranch Pipeline from this repository and
run it on a Linux agent with Git, Docker and access to a Docker daemon and ACR.
Set the `ACR_LOGIN_SERVER` build parameter to the registry's login server, such
as `myregistry.azurecr.io`. Create a Jenkins username/password credential named
`acr-push-credentials`: use an Azure service principal's application (client)
ID as the username and its secret as the password, and grant it permission to
push to the registry (for example, the `AcrPush` role). Keep the credential
in Jenkins, not in the repository.
