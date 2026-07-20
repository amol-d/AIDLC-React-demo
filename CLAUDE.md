# CLAUDE.md — AIDLC-React-demo

Guidance for Claude (and Claude Code GitHub workflows) working in this repository.

## What this repo is

An Nx + pnpm monorepo demonstrating an **AI-Driven Development Lifecycle (AIDLC)**:
features arrive as PRDs / issues / JIRA tickets / Slack commands / `@claude` (or `@codex`)
comments, an LLM implements them, CI reviews/tests/builds, and merges deploy to
DEV / PREPROD / PROD (Firebase App Hosting). It is the React counterpart of the Flutter
AIDLC-Demo.

- Apps live in `apps/` (`app1` = full Next.js demo, `app2` = minimal skeleton).
- Reusable packages live in `packages/` (`shared`, `domain`, `data`).
- Node is pinned via `.nvmrc`; pnpm is pinned via `packageManager` in `package.json`.

## Commands (always from repo root)

```sh
corepack enable && pnpm install     # once; installs the pinned pnpm + deps
pnpm nx run-many -t lint typecheck test   # verify everything
pnpm nx build app1                  # Next.js production build (SSR)
pnpm nx dev app1                    # dev server on http://localhost:3000
pnpm nx test app1                   # component tests (Vitest + RTL)
pnpm nx e2e app1-e2e                # Playwright end-to-end smoke
pnpm nx format:write                # Prettier
pnpm nx graph                       # project graph
```

## Architecture rules (non-negotiable)

Dependency direction, enforced at lint time by Nx tags
(`@nx/enforce-module-boundaries`): `app → domain, data, shared`; `data → domain, shared`;
`domain → shared`. **`domain` must never import `data`.** Apps never import each other.

API-backed feature flow:

```
UI (page/component) → RTK Query → use case → Repository → RepositoryImpl → AppApiService (axios) → zod DTO → mapper → entity
```

| Piece                      | Location                                          |
| -------------------------- | ------------------------------------------------- |
| Domain entities            | `packages/domain/src/entity/`                     |
| Use cases                  | `packages/domain/src/usecase/`                    |
| Repository interface       | `packages/domain/src/repository/repository.ts`    |
| zod DTOs                   | `packages/data/src/model/`                        |
| API service                | `packages/data/src/api/app-api-service.ts`        |
| Data mappers               | `packages/data/src/mapper/`                       |
| RepositoryImpl             | `packages/data/src/repository/repository-impl.ts` |
| Composition root (DI)      | `packages/data/src/di/container.ts`               |
| Constants / env / i18n     | `packages/shared/src/`                            |
| Store + slices + RTK Query | `apps/app1/lib/store/`                            |

Conventions:

- **Dependency injection**: build the object graph in `createContainer()` and inject it as
  the Redux store's `thunk.extraArgument`; RTK Query `queryFn`s call use cases via `extra`.
- Use cases extend `BaseFutureUseCase` / `BaseSyncUseCase`, validate inputs first (throw
  `ValidationError`).
- DTOs are zod schemas with nullable/tolerant transport fields; mappers produce non-null
  entities. Parse loudly — never silently accept an uncertain shape (see the
  `accessToken`/`token` fallback in `login-response.ts`).
- `domain` is framework-free (no React/Next/axios imports). `packages/shared` must stay
  free of client-only imports (e.g. `react-i18next`) so it is safe in Server Components.
- Route guarding is SSR via `apps/app1/middleware.ts` (reads the session cookie).
- User-facing strings live in `packages/shared/src/i18n/locales/{en,hi}.json`.

## Testing expectations

- zod DTO wire-shape tests (nulls, legacy keys) in `packages/data`.
- Use-case tests with a mock `Repository` in `packages/domain`.
- RepositoryImpl tests with in-memory storage + mocked API in `packages/data`.
- Component tests (Vitest + Testing Library) in `apps/app1`; E2E smoke (Playwright) in
  `apps/app1-e2e`.
- Run the affected project's tests first, then `pnpm nx run-many -t test`.

## Git / PR flow

Branches: `feature/*` → `dev` → `preprod` → `main` (prod). Merges to dev/preprod/main
trigger the corresponding App Hosting rollout. Keep PRs scoped to one feature.

**Promotion gate:** after a feature is committed and tested on its `feature/*` branch,
ASK THE USER before creating the PR to `dev`. Ask again before promoting `dev → preprod`
and `preprod → main`. One approval covers one promotion only — never chain them.

**Version bump:** when raising a `feature/*` → `dev` PR, bump app1's **minor** version in
`apps/app1/lib/version.ts` as the last change before committing — minor +1, patch → 0
(`1.0.0` → `1.1.0`). Docs/CI/tooling-only PRs may skip it.

Before pushing: `pnpm nx run-many -t lint typecheck test build`.

## Safety

- Never commit secrets, tokens, env values, or service-account files.
- Preserve interceptor, auth, mapper, and error-mapping behaviour.
- Do not silently accept uncertain API shapes — use tolerant zod parsing with tests.

More detail: `Documentation/` (start at `Documentation/README.md`).
