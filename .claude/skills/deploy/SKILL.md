---
name: deploy
description: Promote code through DEV -> PREPROD -> PROD environments. Use when asked to deploy, release, or promote a build.
---

# Deployment / promotion flow

Deployments are branch-driven via **Firebase App Hosting**: each environment has a backend
connected to a branch, and a merge triggers a rollout. Merging IS deploying.

## Gate: ask before every promotion

**Never raise a PR to the next stage without explicit user approval.** The loop:

```
new feature -> feature/<slug> -> commit -> verify (lint + typecheck + test + build [+ e2e])
  -> green? ASK: "create PR to dev?"
  -> merged to dev -> DEV rollout -> test on DEV
  -> green? ASK: "create PR to preprod?"
  -> merged to preprod -> PREPROD rollout -> test on PREPROD
  -> green? ASK: "create PR to main?"
  -> merged to main -> PROD rollout -> verify PROD
```

Approval is per-promotion: yes for dev does not imply yes for preprod or main.

| Branch    | Environment | App Hosting backend | Env config                |
| --------- | ----------- | ------------------- | ------------------------- |
| `dev`     | DEV         | `app1-dev`          | `apphosting.dev.yaml`     |
| `preprod` | PREPROD     | `app1-preprod`      | `apphosting.preprod.yaml` |
| `main`    | PROD        | `app1-prod`         | `apphosting.prod.yaml`    |

## To deploy

With user approval, merge the PR into the environment branch. App Hosting builds and rolls
out the connected backend automatically. The `.github/workflows/deploy-<env>.yml` workflow
also creates a rollout via `firebase apphosting:rollouts:create` (secret-gated; skips
cleanly when `FIREBASE_SERVICE_ACCOUNT` is absent) and can be re-run via `workflow_dispatch`.

## To promote (after user approval)

```sh
gh pr create --base preprod --head dev --title "Promote dev to preprod" \
  --body "Promotion PR. Changes included: <list>"
```

Same pattern for PREPROD -> PROD (`--base main --head preprod`), again only after asking.

## Rules

- Never push directly to `dev`/`preprod`/`main` — always PR.
- Promotion PRs contain only what came through the lower branch.
- After a PROD rollout, verify the hosted app: `/home` guards to `/login`, sign in with the
  demo creds, confirm the flavor badge reads PROD.

## Rollback

Revert the merge commit on the affected branch (`git revert -m 1 <sha>`) and merge via PR;
App Hosting rolls out the reverted state. Or roll back to a previous rollout in the Firebase
console.
