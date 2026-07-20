# 07 — Navigation & routing

## App Router slugs

File-based routes under `apps/app1/app/` give clean URLs: `/login`, `/home`, `/settings`.
`/` (`app/page.tsx`) redirects to `/home`. Deep-linking to any slug works natively — the
SSR guard decides whether to serve or redirect.

## SSR auth guard (`middleware.ts`)

The Next.js counterpart to the Flutter repo's `AuthGuard`. It runs on the server for every
matched request, reads the **session cookie**, and:

- redirects unauthenticated users off protected routes (`/home`, `/settings`) → `/login`;
- redirects an already-authenticated user away from `/login` → `/home`.

```ts
export const config = { matcher: ['/home/:path*', '/settings/:path*', '/login'] };
```

The session token is stored in a cookie (not just localStorage) precisely so the server
middleware can read it. Client navigations also pass through middleware, so setting the
cookie during login and then `router.push('/home')` is guarded correctly.

## Client navigation

Pages use `next/navigation`'s `useRouter().push(...)` after a successful login/logout. Links
between screens use `next/link`.
