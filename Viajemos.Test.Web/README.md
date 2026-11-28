# Viajemos.Test.Web.Next

Next.js + React + PrimeReact version of `Viajemos.Test.Web` (the ASP.NET Core MVC front end).
It keeps the same screens and look (Bootstrap 4 card, navbar and alerts, with PrimeReact's
Bootstrap 4 theme for the controls) and talks to the same API Gateway.

| MVC route      | Next.js route        | Screen               |
|----------------|----------------------|----------------------|
| `/Home/Index`  | `/editorials` (`/`)  | Editorial list       |
| `/Home/Create` | `/editorials/create` | Create editorial     |
| `/Book/Index`  | `/books`             | Book list            |
| `/Book/Create` | `/books/create`      | Create book + authors|

## Getting started

Requires Node.js 18.17 or later (`nvm use` reads `.nvmrc`).

```bash
npm install
npm run dev
```

Open http://localhost:3000. The API Gateway and the Book API must be running.

## Configuration

- **`.env`**: only the full base URL of the API Gateway:
  ```
  API_BASE_URL=http://localhost:5000
  ```
- **`src/config/app_constants.ts`**: the API paths, built from `API_BASE_URL`
  (`API_PATHS.BOOKS`, `API_PATHS.EDITORIALS`, `API_PATHS.AUTHORS`).

The API is only called from the server (Server Components and Server Actions), so the URL
is never sent to the browser and no CORS setup is needed.

## Architecture

The code follows Clean Architecture: dependencies point inwards
(`app` / `presentation` → `infrastructure` → `application` → `domain`).

```
src/
├── app/                 Routing only (Next.js App Router pages, layout, error page)
├── config/              env.ts (.env reader), app_constants.ts (API paths), routes.ts
├── domain/              Entities (Book, Author, Editorial) and repository interfaces
├── application/         Use cases, form drafts and validation rules
├── infrastructure/      HTTP client, API DTOs + mappers, repositories, DI container
└── presentation/
    ├── actions/         Server Actions (create editorial / book)
    ├── hooks/           Form state and submit logic (useEditorialForm, useBookForm)
    ├── components/      layout/, shared/, editorials/, books/
    ├── providers/       PrimeReact provider
    └── styles/          Global styles ported from the SCSS files
```

- **Pages** (`src/app`) load data through `container` use cases and render components.
- **Components** only display data and raise events; the form logic lives in hooks.
- **Validation** rules (same messages as the FluentValidation validators) live in
  `application/validation` and run both in the browser and again on the server.

## Scripts

| Command             | Description           |
|---------------------|-----------------------|
| `npm run dev`       | Development server    |
| `npm run build`     | Production build      |
| `npm start`         | Run the production build |
| `npm run lint`      | ESLint                |
| `npm run typecheck` | TypeScript check      |
