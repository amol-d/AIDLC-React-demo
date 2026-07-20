# 10 — Environments & flavors

Three flavors — **dev / preprod / prod** — mirror the Flutter repo's flavors.

## Runtime resolution

`packages/shared/src/model/flavor.ts` defines the `Flavor` enum; `readEnv()`
(`constants/env-constants.ts`) resolves the active environment from `NEXT_PUBLIC_*` vars:

| Var                        | Meaning                                             |
| -------------------------- | --------------------------------------------------- |
| `NEXT_PUBLIC_APP_FLAVOR`   | `dev` \| `preprod` \| `prod` (defaults to `dev`)    |
| `NEXT_PUBLIC_API_BASE_URL` | API base (defaults to the per-flavor dummyjson URL) |
| `NEXT_PUBLIC_APP_VERSION`  | optional override for the version label             |

These are inlined by Next at build time and are safe on server and client. The active flavor
is shown in the UI via `<FlavorBadge />`.

## Per-environment config

Each App Hosting backend sets the env vars for its flavor via an environment-specific
config file:

| Branch    | Backend        | Config                    | `NEXT_PUBLIC_APP_FLAVOR` |
| --------- | -------------- | ------------------------- | ------------------------ |
| `dev`     | `app1-dev`     | `apphosting.dev.yaml`     | `dev`                    |
| `preprod` | `app1-preprod` | `apphosting.preprod.yaml` | `preprod`                |
| `main`    | `app1-prod`    | `apphosting.prod.yaml`    | `prod`                   |

See [13-ci-cd-and-deployment.md](13-ci-cd-and-deployment.md) and
[setup/firebase-apphosting.md](setup/firebase-apphosting.md).
