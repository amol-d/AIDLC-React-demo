---
name: feature-development
description: Implement a new feature in the AIDLC-React-demo Nx monorepo following clean architecture. Use when asked to add a screen, API integration, or any product feature from a PRD, issue, or ticket.
---

# Feature development recipe

Follow this exact flow for any API-backed feature. The auth feature (login/home) is the
canonical reference — mirror its structure, naming, and tests.

## 1. Plan the slices

Identify: entity(ies), endpoint(s), use case(s), UI screen(s). Prefer extending a nearby
feature's structure over inventing a new one.

## 2. Implement bottom-up

| Step              | File                                                       | Reference                 |
| ----------------- | ---------------------------------------------------------- | ------------------------- |
| Endpoint path     | `packages/shared/src/constants/url-constants.ts`           | `loginPath`               |
| Entity            | `packages/domain/src/entity/<name>.ts`                     | `user.ts`                 |
| Repository method | `packages/domain/src/repository/repository.ts`             | `login()`                 |
| Use case          | `packages/domain/src/usecase/<feature>/<verb>-use-case.ts` | `login-use-case.ts`       |
| zod DTO           | `packages/data/src/model/<feature>/`                       | `login-response.ts`       |
| Mapper            | `packages/data/src/mapper/`                                | `user-data-mapper.ts`     |
| API method        | `packages/data/src/api/app-api-service.ts`                 | `login()`                 |
| RepositoryImpl    | `packages/data/src/repository/repository-impl.ts`          | `login()`                 |
| DI wiring         | `packages/data/src/di/container.ts`                        | `useCases.login`          |
| RTK Query + slice | `apps/app1/lib/store/`                                     | `api.ts`, `auth-slice.ts` |
| Page (App Router) | `apps/app1/app/<route>/page.tsx`                           | `app/login/page.tsx`      |

Rules:

- Use cases: `BaseFutureUseCase` (async) / `BaseSyncUseCase` (sync); validate inputs first
  (throw `ValidationError`).
- DTOs are zod schemas with nullable transport fields; mappers produce non-null entities.
  Keep tolerant parsing (see the `accessToken`/`token` fallback).
- New user-facing strings: add to `packages/shared/src/i18n/locales/en.json` AND `hi.json`.
- Export new public symbols from each package's `src/index.ts` barrel.
- DI: construct new use cases in `createContainer()`; call them from RTK Query `queryFn`s
  via the injected `extra` (never `fetch`/axios directly in the UI).
- `domain` stays framework-free; `packages/shared` stays free of client-only imports.

## 3. Verify

```sh
pnpm nx run-many -t lint typecheck test
pnpm nx build app1
pnpm nx e2e app1-e2e      # if the UI changed
```

## 4. Tests (required, every layer touched)

- zod DTO wire-shape test (missing fields, legacy keys) — `packages/data/src/model/`
- Mapper null-tolerance test — `packages/data/src/mapper/`
- Use-case forwarding/validation test — `packages/domain/src/usecase/`
- Component test (Vitest + Testing Library) — `apps/app1/`
- Extend the Playwright smoke (`apps/app1-e2e/src/smoke.spec.ts`) for new user flows.

## 5. Bump the version

Once implemented, tested, and green, **bump the app version before committing** — the last
change, riding in the same feature → dev PR. In `apps/app1/lib/version.ts`, bump the
**minor** segment and reset patch to 0:

```
APP_VERSION '1.0.0' -> '1.1.0' -> '1.2.0'
```

Pure docs/CI/tooling PRs (no app behaviour change) may skip the bump.

## 6. PR

Branch `feature/<slug>` from `dev`, PR into `dev`. Description: what/why, screens touched,
the version bump, and test evidence. Never commit generated build output or secrets. Ask
the user before opening the PR (see the `deploy` skill's promotion gate).
