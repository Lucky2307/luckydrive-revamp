# Elysia with Bun runtime

## Getting Started
To get started with this template, simply paste this command into your terminal:
```bash
bun create elysia ./elysia-example
```

## Development
To start the development server run:
```bash
bun run dev
```

Open http://localhost:3000/ with your browser to see the result.

## Docker Compose

```bash
docker compose up --build
```

Runs the app on http://localhost:3000 with SQLite persisted in the `app-data` volume.
AWS/S3 settings are read from your shell environment or a local `.env` file.

## Project Structure

Feature-based (not layer-based), following the
[Elysia best practice guide](https://elysiajs.com/essential/best-practice.html).
Each feature folder owns its own controller, service and model.

```
src/
├── index.ts            # entry point — boots the server
├── app.ts              # root Elysia instance, composes every module
├── modules/            # one folder per feature
│   ├── auth/
│   │   ├── index.ts    #   controller: Elysia instance (routing, validation, cookies)
│   │   ├── service.ts  #   service: business logic, decoupled from Elysia
│   │   └── model.ts    #   model: request/response schemas + their types
│   └── upload/
│       ├── index.ts
│       ├── service.ts
│       └── model.ts
└── utils/
    └── file/           # generic helpers, decoupled from any feature
```

### Layer responsibilities

- **Controller** (`modules/*/index.ts`) — an Elysia instance, `1 instance = 1 controller`.
  Never pass the whole `Context` to a controller; destructure only what is needed so Elysia
  keeps inferring types correctly.
- **Service** (`modules/*/service.ts`) — `abstract class` with `static` methods, so no
  instance is allocated and the logic stays testable and framework-agnostic. Throw
  `status(...)` from `elysia` for HTTP errors.
- **Model** (`modules/*/model.ts`) — schemas built with `Elysia.t`. The runtime schema is
  the single source of truth; types are derived with `UnwrapSchema`, never hand-written
  next to it. Register with `.model()` and reference by name (`body: "auth.SignInBody"`)
  so schemas get names, appear in OpenAPI, and cache their inferred types.

## Endpoints

| Method | Path              | Body                                   |
| ------ | ----------------- | -------------------------------------- |
| POST   | `/api/auth/login` | `{ email, password }`                  |
| POST   | `/api/upload`     | `multipart/form-data` (`file`, optional `folderId`) |

Both services are stubs — input is validated and the request returns `200` with an empty
body. Add a `response` schema per route once the services return data.