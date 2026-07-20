# 01 — Project overview

AIDLC-React-demo demonstrates an **AI-Driven Development Lifecycle**: a requirement (PRD,
BRD, JIRA ticket, Slack command, or a one-line `@codex`/`@claude` GitHub comment) is turned
by an LLM agent into implemented, tested, reviewed, and deployed code — through
DEV → PREPROD → PROD, with a human approval gate at every promotion.

| Aspect          | Choice                                                      |
| --------------- | ----------------------------------------------------------- |
| Framework       | Next.js 15 (App Router), TypeScript, React 19 — SSR         |
| Monorepo        | Nx + pnpm (`apps/*`, `packages/*`)                          |
| State/data      | Redux Toolkit + RTK Query                                   |
| Data validation | zod (tolerant DTO parsing)                                  |
| HTTP            | axios (with header/auth/log interceptors)                   |
| i18n            | react-i18next (en/hi), in-app toggle                        |
| Runtime pin     | Node 22 via `.nvmrc`; pnpm via `packageManager`             |
| Tests           | Vitest + Testing Library + Playwright                       |
| Deploy          | Firebase App Hosting (SSR), per-env backends                |
| AI automation   | `@codex` (OpenAI) and `@claude` (Anthropic), each key-gated |

It is a faithful React counterpart of the Flutter **AIDLC-Demo**: same clean-architecture
layering, same login/home/settings feature set against the public dummyjson API, same
branch-driven deploy model and agent tooling.
