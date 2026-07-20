# 11 — Testing

Tests exist at every layer; run with Nx.

| Layer    | Tool                             | Location                           | Covers                                            |
| -------- | -------------------------------- | ---------------------------------- | ------------------------------------------------- |
| shared   | Vitest (node)                    | `packages/shared/src/**/*.spec.ts` | Result, runCatching, error mapper, Flavor         |
| domain   | Vitest (node)                    | `packages/domain/src/**/*.spec.ts` | use-case forwarding/validation (mock Repository)  |
| data     | Vitest (node)                    | `packages/data/src/**/*.spec.ts`   | zod DTO wire-shape, mappers, RepositoryImpl       |
| app1     | Vitest + Testing Library (jsdom) | `apps/app1/**/*.spec.tsx`          | components (login form, badge, version)           |
| app1-e2e | Playwright                       | `apps/app1-e2e/src/*.spec.ts`      | login → home → settings → logout, guard, language |

## Commands

```sh
pnpm nx run-many -t test        # all unit/component tests
pnpm nx test <project>          # one project
pnpm nx e2e app1-e2e            # Playwright (starts the dev server automatically)
pnpm nx affected -t test        # only what changed
```

## Conventions

- DTOs: assert both the modern and legacy token keys, and tolerance to missing fields.
- Use cases: mock the `Repository`; assert forwarding and validation (`ValidationError`).
- Components: wrap in `<Provider store={makeStore()}>` + `<I18nextProvider>`; mock
  `next/navigation` where a router is needed. MSW is available for network-level mocking.
- E2E: extend `smoke.spec.ts` for each new user-facing flow.
