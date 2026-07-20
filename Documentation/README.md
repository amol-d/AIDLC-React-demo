# Documentation

Full docs for **AIDLC-React-demo** — an AI-Driven Development Lifecycle on an Nx + pnpm +
Next.js monorepo.

## Quick start

```sh
nvm use && corepack enable && pnpm install
pnpm nx dev app1     # http://localhost:3000 — sign in with emilys / emilyspass
```

## Index

| #   | Doc                                                      | Covers                                                |
| --- | -------------------------------------------------------- | ----------------------------------------------------- |
| 01  | [Project overview](01-project-overview.md)               | What AIDLC is; the requirement → LLM → deploy loop    |
| 02  | [Architecture](02-architecture.md)                       | Layers, dependency direction, Nx boundary enforcement |
| 03  | [Getting started](03-getting-started.md)                 | Node/pnpm setup, everyday commands                    |
| 04  | [Monorepo structure](04-monorepo-structure.md)           | Folder-by-folder map                                  |
| 05  | [Applications](05-applications.md)                       | app1 (full) vs app2 (skeleton)                        |
| 06  | [State management](06-state-management.md)               | Redux Toolkit + RTK Query + DI container              |
| 07  | [Navigation & routing](07-navigation-and-routing.md)     | App Router slugs, SSR auth guard                      |
| 08  | [Dependency injection](08-dependency-injection.md)       | Composition root + thunk extraArgument                |
| 09  | [Networking & data](09-networking-and-data.md)           | axios client, interceptors, zod DTOs, mappers         |
| 10  | [Environments & flavors](10-environments-and-flavors.md) | dev/preprod/prod, env vars, badge                     |
| 11  | [Testing](11-testing.md)                                 | Vitest, Testing Library, MSW, Playwright              |
| 12  | [AIDLC automation](12-aidlc-automation.md)               | `@codex` and `@claude` backends                       |
| 13  | [CI/CD & deployment](13-ci-cd-and-deployment.md)         | Branching, App Hosting rollouts                       |
| 14  | [Coding conventions](14-coding-conventions.md)           | Naming, file layout, barrels                          |

## Setup guides

- [Firebase App Hosting](setup/firebase-apphosting.md)
- [GitHub setup (secrets, branch protection, AI apps)](setup/github-setup.md)
- [JIRA / Slack / Figma integrations](setup/integrations-jira-slack-figma.md)
