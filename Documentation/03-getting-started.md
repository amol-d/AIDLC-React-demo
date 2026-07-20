# 03 — Getting started

## Prerequisites

- **Node 22** — the version is pinned in `.nvmrc`. Use `nvm`, `fnm`, or Volta.
- **pnpm** — pinned via `packageManager` in `package.json`; enable with `corepack enable`
  (no separate install needed).

## Setup

```sh
git clone git@github.com:amol-d/AIDLC-React-demo.git
cd AIDLC-React-demo

nvm use            # or: fnm use / volta will auto-pin — reads .nvmrc (Node 22)
corepack enable    # activates the pinned pnpm
pnpm install
```

## Run

```sh
pnpm nx dev app1                 # http://localhost:3000
pnpm nx dev app2                 # the minimal skeleton app
```

Sign in with the demo credentials **emilys / emilyspass** (public dummyjson.com API).

## Everyday commands

```sh
pnpm nx run-many -t lint typecheck test   # verify everything
pnpm nx build app1                        # SSR production build
pnpm nx test app1                         # component tests (Vitest + RTL)
pnpm nx e2e app1-e2e                       # Playwright end-to-end
pnpm nx format:write                      # Prettier
pnpm nx graph                             # interactive project graph
pnpm nx affected -t test                  # only what changed
```

## Troubleshooting

- **Wrong Node version** — run `nvm use`; CI reads the same `.nvmrc`.
- **`pnpm` not found** — run `corepack enable` (bundled with Node).
- **Type errors after editing a package** — run `pnpm nx typecheck <project>`; libs are
  consumed as source via TS path aliases, so an app build also surfaces them.
