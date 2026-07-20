# 09 — Networking & data

All in `packages/data`.

## Client stack

```
AppApiService  →  RestApiClient (axios instance)  →  interceptors
```

- **`RestApiClient`** (`api/rest-api-client.ts`) wraps an axios instance and normalises every
  transport failure into a `RemoteError` (status + message).
- **Interceptors** (`api/interceptor/interceptors.ts`): header (JSON content-type), auth
  (`Authorization: Bearer <token>` from storage), and a dev-only request/response logger.
- **`AppApiService`** (`api/app-api-service.ts`) exposes `login()` and `getMe()`. It parses
  raw JSON through zod `safeParse`; an unexpected shape becomes a `RemoteError` — never a
  silent accept.

## DTOs (zod)

`model/auth/` holds tolerant schemas. `LoginResponse` reads the access token with a legacy
`token` fallback:

```ts
export function effectiveAccessToken(dto: LoginResponse): string {
  return dto.accessToken ?? dto.token ?? '';
}
```

This mirrors the Flutter repo's `LoginResponse.effectiveAccessToken` — a change to the API's
token key won't silently break login, and it's covered by fixture tests.

## Mappers

`mapper/` transforms nullable DTOs into non-null domain entities (`BaseDataMapper<R, M>`),
defaulting missing fields to empty strings.

## Storage

`storage/` provides a cookie-backed `TokenStorage` (so SSR middleware can read the session)
and a localStorage-backed `PreferenceStorage` (language), each with an in-memory variant for
tests. Both guard `document`/`window` so they no-op safely on the server.

## RepositoryImpl

`repository/repository-impl.ts` orchestrates API + mappers + storage, and handles business
errors inside 2xx responses (e.g. a login response with no token throws `RemoteError`).
