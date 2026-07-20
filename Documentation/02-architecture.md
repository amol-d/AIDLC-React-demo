# 02 — Architecture

## Layers and dependency direction

```
apps/app1, apps/app2   (Next.js apps)
        │  depends on
        ▼
packages/data  ──►  packages/domain  ──►  packages/shared
 (DTOs, mappers,     (entities, use cases,   (constants, errors,
  axios, RepoImpl,    Repository interface)    Result, i18n, Flavor)
  DI container)
```

- `app → domain, data, shared`
- `data → domain, shared`
- `domain → shared`
- **`domain` never imports `data`** and is framework-free (no React/Next/axios).
- Apps never import each other.

## Enforcement

Each project is tagged in its `project.json` (`type:app | type:data | type:domain |
type:shared`). The root `eslint.config.mjs` uses `@nx/enforce-module-boundaries` with
`depConstraints` that encode the allowed dependencies — so a layer violation **fails
`pnpm nx lint`**, not just code review. This is stronger than the Flutter repo's
convention-only rule.

## API-backed feature flow

```
UI (page/component)
  → RTK Query endpoint (queryFn)
    → use case
      → Repository (interface)
        → RepositoryImpl
          → AppApiService (axios)
            → zod DTO (tolerant parse)
              → mapper → domain entity
```

The dependency graph is injected once via `createContainer()` and handed to the Redux store
as `thunk.extraArgument`, so the UI never touches axios/`fetch` directly. See
[08-dependency-injection.md](08-dependency-injection.md).
