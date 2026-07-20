---
name: node-upgrade
description: Upgrade the pinned Node.js (or pnpm) version across the monorepo. Use when asked to bump, update, or upgrade the Node or pnpm version.
---

# Node / pnpm upgrade

`.nvmrc` is the single source of truth for the Node version — local dev (`nvm`/Volta/fnm)
and CI (`.github/actions/node-setup` reads `node-version-file: .nvmrc`) both follow it. So
the Node bump is essentially one edit; the rest is verifying the workspace still builds and
runs.

## 1. Set the version (source of truth)

Edit `.nvmrc` (e.g. `22` → `24`). Then locally:

```sh
nvm install && nvm use     # or: fnm use / volta pin node@<ver>
```

## 2. Align engines + pnpm

- Update `engines.node` in the root `package.json` to match the new major.
- To bump pnpm, update `packageManager` (e.g. `pnpm@9.15.4` → `pnpm@9.x`) and run
  `corepack use pnpm@<ver>`.

## 3. Re-resolve

```sh
corepack enable
pnpm install
```

## 4. Static verify

```sh
pnpm nx run-many -t lint typecheck test
pnpm nx build app1 && pnpm nx build app2
```

Fix any new type or lint errors the newer toolchain surfaces — do not suppress them.

## 5. Runtime verify — the apps must work on the new runtime

```sh
pnpm nx dev app1        # then the smoke flow below
pnpm nx e2e app1-e2e    # automated smoke
```

Smoke (app1): `/home` guards to `/login`; sign in `emilys`/`emilyspass` → real dummyjson
round-trip → `/home` shows the profile; refresh keeps the session (cookie); logout → login;
settings en↔hi toggle + version label; flavor badge reads DEV. Resolve any regression
before proceeding.

## 6. Update docs that name the version

`README.md`, `AGENTS.md`, `Documentation/03-getting-started.md`, and any doc citing the Node
version. Also confirm App Hosting's runtime (`apphosting.yaml` `runtime`/Node) matches.

## 7. PR

Branch `feature/node-upgrade-<ver>` from `dev`, PR into `dev`. This is a **tooling** change:
skip the app version bump (the docs/CI/tooling carve-out in the `feature-development`
skill). Ask the user before opening the PR; promote via the `deploy` skill.
