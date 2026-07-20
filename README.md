# AIDLC-React-demo

**AI-Driven Development Lifecycle, demonstrated end to end — for React.** State a
requirement — a PRD, a GitHub issue, a JIRA ticket, or a one-line `@codex` / `@claude`
comment — and an LLM agent implements it, tests it, gets it reviewed, and ships it through
DEV → PREPROD → PROD.

The vehicle is a production-shaped **Nx + pnpm monorepo** with clean architecture:
Next.js (App Router) apps, three shared packages, Redux Toolkit + RTK Query, zod-validated
data, localization (en/hi) with an in-app toggle, per-environment flavors, an SSR auth
guard, and tests at every layer. It is the React counterpart of the Flutter `AIDLC-Demo`.

## The lifecycle

```
  PRD / issue / JIRA / Slack / prompt
                │  @codex or @claude mention
                ▼
   ┌─ codex.yml / claude.yml ───┐     AI implements the feature following
   │  plan → code → test → PR   │     AGENTS.md + .claude/skills/feature-development
   └────────────┬───────────────┘
                ▼
   ci.yml (lint • typecheck • test • build)  +  AI code review
                │ merge (human-approved at every stage)
                ▼
   dev ──PR──► preprod ──PR──► main
    │             │              │
 rollout DEV  rollout PREPROD  rollout PROD     (Firebase App Hosting, SSR)
```

## Quick start (local)

```sh
git clone git@github.com:amol-d/AIDLC-React-demo.git && cd AIDLC-React-demo
nvm use            # Node 22 (from .nvmrc)
corepack enable    # activates the pinned pnpm
pnpm install

pnpm nx dev app1   # http://localhost:3000
```

Sign in with **emilys / emilyspass** (live round-trip against the public dummyjson API,
through the full use-case → repository → zod DTO → mapper pipeline).

## Try the AI lifecycle

1. Add `OPENAI_API_KEY` and/or `ANTHROPIC_API_KEY` as repo secrets — steps in
   [Documentation/setup/github-setup.md](Documentation/setup/github-setup.md). Each agent
   workflow runs only when its key is present.
2. Open an issue:
   > @codex Add a version label under the login button. Follow the feature-development skill.
3. Watch the agent open a PR into `dev`, the AI reviewer comment on it — then approve and
   merge to see it deployed.

## Repository map

| Path                 | What                                                                                              |
| -------------------- | ------------------------------------------------------------------------------------------------- |
| `apps/app1`          | Full demo app — login, home, settings (live en/hi toggle), SSR guard, flavor badge, version label |
| `apps/app2`          | Minimal second app proving multi-app support                                                      |
| `apps/app1-e2e`      | Playwright end-to-end smoke tests                                                                 |
| `packages/domain`    | Entities, use cases, `Repository` interface (framework-free)                                      |
| `packages/data`      | zod DTOs, mappers, axios client + interceptors, `RepositoryImpl`, DI container                    |
| `packages/shared`    | Constants, errors, `Result`, i18n resources, `Flavor`                                             |
| `.claude/skills/`    | Agent skills: feature-development, code-review, deploy, jira-ticket, node-upgrade                 |
| `.github/workflows/` | CI, `@codex` + `@claude` agents, AI review, per-env App Hosting deploys                           |
| `Documentation/`     | Full docs — start at [Documentation/README.md](Documentation/README.md)                           |

## Branching

`feature/*` → `dev` (DEV) → `preprod` (PREPROD) → `main` (PROD). Merges deploy; promotions
are plain PRs between environment branches. Details:
[Documentation/13-ci-cd-and-deployment.md](Documentation/13-ci-cd-and-deployment.md).

## Commands

```sh
pnpm nx run-many -t lint typecheck test   # verify everything
pnpm nx build app1                        # SSR production build
pnpm nx test app1                         # component tests (Vitest + RTL)
pnpm nx e2e app1-e2e                       # Playwright end-to-end
pnpm nx format:write                      # Prettier
```

Agent rules live in [CLAUDE.md](CLAUDE.md) / [AGENTS.md](AGENTS.md).
