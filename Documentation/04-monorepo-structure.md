# 04 — Monorepo structure

```
AIDLC-React-demo/
├── apps/
│   ├── app1/                  # Full Next.js app (App Router)
│   │   ├── app/               # Routes: /login /home /settings + layout, providers
│   │   ├── components/        # FlavorBadge, VersionLabel
│   │   ├── lib/               # container (DI), store (RTK + RTK Query), i18n, version
│   │   ├── middleware.ts      # SSR auth guard
│   │   └── vitest.config.ts   # component tests
│   ├── app2/                  # Minimal skeleton (shared only)
│   └── app1-e2e/              # Playwright end-to-end
├── packages/
│   ├── shared/                # constants, env, errors, Result, i18n resources, Flavor
│   ├── domain/                # entities, use cases, Repository interface
│   └── data/                  # zod DTOs, mappers, axios client, RepositoryImpl, container
├── .claude/skills/            # feature-development, code-review, deploy, jira-ticket, node-upgrade
├── .github/                   # workflows, composite actions, templates, issue/PR templates
├── Documentation/             # this folder
├── .nvmrc                     # Node version (source of truth, read by CI)
├── nx.json  tsconfig.base.json  eslint.config.mjs
├── apphosting*.yaml  .firebaserc
└── CLAUDE.md  AGENTS.md  README.md
```

Path aliases (`tsconfig.base.json`): `@aidlc/shared`, `@aidlc/domain`, `@aidlc/data` map to
each package's `src/index.ts` barrel. Layer boundaries between these are enforced by Nx tags
(see [02-architecture.md](02-architecture.md)).
