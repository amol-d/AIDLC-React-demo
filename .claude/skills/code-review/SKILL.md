---
name: code-review
description: Review a PR or diff against AIDLC-React-demo architecture and quality rules. Use for any code review request in this repository.
---

# Code review checklist

## 1. Layer violations (blockers)

- `packages/domain` must not import `@aidlc/data` or any framework (React/Next/axios).
- Apps must not import each other.
- `packages/shared` must not import client-only libs (e.g. `react-i18next`) — it is used in
  Server Components.
- Confirm `pnpm nx run-many -t lint` passes: `@nx/enforce-module-boundaries` catches most
  layer breaks, but check new `import` lines by eye too.

## 2. Data correctness

- New DTOs are zod schemas with nullable/tolerant transport fields; mappers produce
  non-null entities. No silently-accepted uncertain shapes.
- API errors are normalised to `RemoteError`; business errors inside 2xx are handled (see
  the missing-token check in `repository-impl.ts`).
- UI calls use cases through the injected container (RTK Query `queryFn` + `extra`), never
  axios/`fetch` directly.

## 3. Tests

- Every touched layer has tests: DTO wire-shape, mapper null-tolerance, use-case
  forwarding/validation, component test, and Playwright smoke coverage for new flows.
- `pnpm nx run-many -t lint typecheck test` and `pnpm nx build app1` are green.

## 4. Conventions

- New strings in both `en.json` and `hi.json`.
- New public symbols exported from the package barrel (`src/index.ts`).
- SSR-safe: no client-only APIs in Server Components; `'use client'` where hooks/state are
  used; the auth guard stays in `middleware.ts`.
- Version bumped in `apps/app1/lib/version.ts` for app-behaviour PRs.

## 5. Safety

- No secrets, env files, or service-account JSON committed; no build output (`.next/`).
- Interceptor/auth/mapper/error behaviour preserved.

Report findings grouped by severity; block on layer violations, missing tests for changed
behaviour, or unsafe parsing.
