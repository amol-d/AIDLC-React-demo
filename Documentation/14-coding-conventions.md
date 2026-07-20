# 14 — Coding conventions

## Files & naming

| Kind             | Convention                         | Example                                   |
| ---------------- | ---------------------------------- | ----------------------------------------- |
| TS modules       | kebab-case                         | `login-use-case.ts`, `rest-api-client.ts` |
| React components | kebab-case file, PascalCase export | `flavor-badge.tsx` → `FlavorBadge`        |
| Tests            | co-located `*.spec.ts(x)`          | `login-response.spec.ts`                  |
| Routes           | App Router folders                 | `app/login/page.tsx`                      |
| Barrels          | `src/index.ts` per package         | re-export public symbols                  |

## TypeScript

- `strict` mode; no `any` in public signatures.
- Domain entities and DTO types are explicit interfaces / `z.infer` types.
- Use cases extend `BaseFutureUseCase` / `BaseSyncUseCase`; validate inputs first.

## React / Next

- Server Components by default; add `'use client'` only where hooks/state/effects are used.
- `packages/shared` must stay free of client-only imports so it is safe in Server Components.
- Data access goes through the store (RTK Query / thunks) and the DI container — never
  axios/`fetch` in a component.

## Imports & boundaries

- Cross-package imports use the `@aidlc/*` aliases and go only in the allowed direction
  (`@nx/enforce-module-boundaries`).
- Import order: external, then `@aidlc/*`, then relative.

## i18n

- All user-facing strings live in `packages/shared/src/i18n/locales/{en,hi}.json`; add to
  both. Access via `useTranslation()` (`t('...')`).

## Formatting

- Prettier (single quotes) — `pnpm nx format:write`. Lint must be clean before pushing.
