# Setup — Firebase App Hosting (SSR)

The Next.js app is server-rendered and deployed on **Firebase App Hosting**, one backend per
environment, each connected to a git branch.

## 1. Prerequisites

- A Firebase project (set its id in `.firebaserc` → `projects.default`).
- `firebase-tools` (`pnpm dlx firebase-tools`) and access to the project.
- App Hosting enabled (Blaze billing plan).

## 2. Config files (in the repo)

- `apphosting.yaml` — base build config. In this Nx monorepo the backend's **root
  directory** is the repo root and the app lives at `apps/app1`; the build runs the
  workspace and outputs the Next.js server for `app1`.
- `apphosting.dev.yaml` / `apphosting.preprod.yaml` / `apphosting.prod.yaml` — per-environment
  overrides that set `NEXT_PUBLIC_APP_FLAVOR` (and any per-env API base URL).

## 3. Create the backends

In the Firebase console (App Hosting) or via CLI, create three backends and connect each to
its branch and environment name:

| Backend        | Branch    | Environment |
| -------------- | --------- | ----------- |
| `app1-dev`     | `dev`     | `dev`       |
| `app1-preprod` | `preprod` | `preprod`   |
| `app1-prod`    | `main`    | `prod`      |

Point each backend's **root directory** at the repo root and its app at `apps/app1` (monorepo
setting). On push to the connected branch, App Hosting builds and rolls out automatically.

## 4. CI-triggered rollouts (optional)

The `deploy-<env>.yml` workflows create a rollout via
`firebase apphosting:rollouts:create --backend <backend>` using a service account. Add the
secret `FIREBASE_SERVICE_ACCOUNT` (JSON) and `FIREBASE_PROJECT_ID`. Without them the deploy
jobs skip cleanly. Native git-triggered rollouts remain the primary mechanism; the workflow
is there for explicit/`workflow_dispatch` re-runs and Slack notifications.

## 5. Verify a deploy

After a rollout, open the backend URL: `/home` should redirect to `/login` when signed out;
sign in with `emilys` / `emilyspass`; confirm the flavor badge matches the environment.

> Never commit the service-account JSON — it is git-ignored. Store it only as a repo secret.
