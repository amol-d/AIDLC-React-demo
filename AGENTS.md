# AGENTS.md — AIDLC-React-demo

Instructions for any AI coding agent working in this repository. (Claude-specific
workflows also read `CLAUDE.md`, which carries the same rules.)

## Setup

```sh
corepack enable
pnpm install
pnpm nx run-many -t lint typecheck test
```

Node is pinned via `.nvmrc` (Node 22); pnpm via `packageManager` in `package.json`. CI reads
the Node version from `.nvmrc` (see the `node-upgrade` skill).

## Verify before finishing any change

```sh
pnpm nx run-many -t lint typecheck test   # all must pass
pnpm nx build app1                        # SSR build must succeed
pnpm nx e2e app1-e2e                       # end-to-end smoke (when UI changed)
```

## Layout and layer rules

- `apps/app1` (full Next.js app), `apps/app2` (skeleton) — separate applications; never
  import one from the other. Change only the requested app unless shared behaviour belongs
  in a package.
- `packages/shared` (constants, env, i18n resources, errors, Result) ← `packages/domain`
  (entities, use cases, Repository interface) ← `packages/data` (zod DTOs, mappers, axios
  API client, RepositoryImpl, DI container).
- **`domain` must never import `data`.** Enforced by Nx tags
  (`@nx/enforce-module-boundaries`) — a violation fails `lint`.
- `packages/shared` must not import client-only libraries (e.g. `react-i18next`) so it is
  safe in React Server Components.

## Adding an API-backed feature (recipe)

1. Endpoint path → `packages/shared/src/constants/url-constants.ts`
2. Entity → `packages/domain/src/entity/` (plain TS)
3. Repository method → `packages/domain/src/repository/repository.ts`
4. Use case → `packages/domain/src/usecase/<feature>/` (`BaseFutureUseCase`, validate first)
5. zod DTO → `packages/data/src/model/<feature>/` (nullable, tolerant)
6. Mapper → `packages/data/src/mapper/` (`BaseDataMapper`, non-null defaults)
7. API method → `packages/data/src/api/app-api-service.ts`
8. Implement in `packages/data/src/repository/repository-impl.ts`; wire in `di/container.ts`
9. RTK Query endpoint + slice → `apps/app1/lib/store/`; page → `apps/app1/app/<route>/`
10. Export from each package's `src/index.ts`; add tests at every layer; run the verify commands.

Copy the auth feature (login/home) end-to-end as the reference implementation.

## Git

Branch from `dev` as `feature/<slug>`; PR back into `dev`. Promotions: `dev → preprod →
main`. Merges deploy automatically (Firebase App Hosting). Never commit secrets, env files,
or build output (`.next/`, `dist/`).

**Version bump:** when raising a `feature/*` → `dev` PR, bump app1's **minor** version in
`apps/app1/lib/version.ts` as the last change (minor +1, patch → 0). Docs/CI/tooling-only
PRs may skip it.

**Promotion gate:** after committing and testing on the feature branch, ask the user before
opening the PR to `dev`. Ask again (separately) before each promotion PR. Never chain
promotions on a single approval.
