# 13 — CI/CD & deployment

## Branching

```
feature/* ──PR──► dev ──PR──► preprod ──PR──► main
                  DEV        PREPROD        PROD
```

- Branch from `dev` as `feature/<slug>`; PR back into `dev`.
- Promotions are plain PRs between environment branches.
- Every PR into `dev` bumps app1's minor version (`apps/app1/lib/version.ts`).
- **Promotion gate**: a human approves before each PR and each promotion (see the `deploy`
  skill).

## CI (`ci.yml`)

On pull_request + push to `dev`/`preprod`/`main`: sets up Node via the `node-setup`
composite action, then runs `nx run-many -t lint typecheck test build`. This is the quality
gate.

## Deployment — Firebase App Hosting (SSR)

Each environment has an App Hosting backend connected to a branch. A merge to that branch
triggers a rollout that builds the Next.js app and serves it (SSR).

| Branch    | Backend        | Env config                |
| --------- | -------------- | ------------------------- |
| `dev`     | `app1-dev`     | `apphosting.dev.yaml`     |
| `preprod` | `app1-preprod` | `apphosting.preprod.yaml` |
| `main`    | `app1-prod`    | `apphosting.prod.yaml`    |

`apphosting.yaml` holds the base build config (monorepo app root = `apps/app1`); the
per-environment files override the `NEXT_PUBLIC_*` env vars.

The `deploy-<env>.yml` workflows also create a rollout via
`firebase apphosting:rollouts:create` using `FIREBASE_SERVICE_ACCOUNT` — secret-gated, so
they skip cleanly until Firebase is wired, and offer a `workflow_dispatch` manual re-run.
Native git-triggered rollouts are the primary mechanism; see
[setup/firebase-apphosting.md](setup/firebase-apphosting.md).
