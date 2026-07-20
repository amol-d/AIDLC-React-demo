# What & why

<!-- What does this change do, and why? Link the issue/ticket. -->

Closes #

# Checklist

- [ ] `pnpm nx run-many -t lint typecheck test build` is green
- [ ] `pnpm nx e2e app1-e2e` passes (if UI changed)
- [ ] Layer rules respected (`domain` does not import `data`; apps don't import each other)
- [ ] New DTOs are tolerant zod schemas **with** wire-shape tests
- [ ] Use-case + component tests added for changed behaviour
- [ ] New user-facing strings added to **both** `en.json` and `hi.json`
- [ ] New public symbols exported from the package barrel (`src/index.ts`)
- [ ] No secrets, env files, or build output committed
- [ ] Version bumped in `apps/app1/lib/version.ts` (feature → dev PRs; skip for docs/CI/tooling)

# Test evidence

<!-- Paste command output / screenshots / the smoke result. -->
