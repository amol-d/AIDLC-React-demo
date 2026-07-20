# 05 — Applications

## app1 (full)

A complete Next.js App Router app:

- **Routes**: `/login`, `/home`, `/settings`, plus `/` which redirects to `/home`.
- **Login** — react-hook-form + zod, prefilled demo creds, real dummyjson round-trip via the
  `login` use case; sets the session cookie and navigates to `/home`.
- **Home** — RTK Query `getCurrentUser` (`/auth/me`) renders avatar / name / email; logout.
- **Settings** — live en/hi language toggle (react-i18next + `setLanguage` use case) and a
  bold version label.
- **FlavorBadge** — shows the active environment (DEV/PREPROD/PROD).
- **SSR auth guard** — `middleware.ts` redirects unauthenticated users off protected routes.
- **PWA** — `public/manifest.webmanifest`; a splash/loading screen during transitions.

## app2 (skeleton)

A deliberately minimal Next.js app depending on `@aidlc/shared` only — one page showing the
app name, the active `Flavor`, and a shared string. It proves the monorepo shares packages
across apps without pulling in domain/data.

Both apps are separate projects and never import each other.
