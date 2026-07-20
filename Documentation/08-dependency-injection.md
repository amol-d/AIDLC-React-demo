# 08 — Dependency injection

The React counterpart to the Flutter repo's get_it/injectable wiring is a **composition
root** plus the Redux store's thunk `extraArgument`.

## Composition root

`packages/data/src/di/container.ts` builds the object graph in order and returns a typed
`Container`:

```
storage (cookie token + localStorage prefs)
  → RestApiClient (axios + interceptors)
    → AppApiService
      → RepositoryImpl
        → use cases (login, logout, getCurrentUser, checkLoginStatus,
                     getLanguage, setLanguage, getAppVersion)
```

`createContainer({ env, appVersion, tokenStorage?, preferenceStorage? })` — the storage
overrides make it trivial to build a test container with in-memory storage.

## Injection

`apps/app1/lib/container.ts` creates the singleton container from the resolved env + app
version. `makeStore()` injects it as `thunk.extraArgument`, so:

- RTK Query `queryFn`s reach use cases via `extra.container.useCases.*`;
- async thunks (e.g. `logout`) do the same.

Components never construct repositories or call axios — they dispatch/read through the store.
This keeps the UI decoupled from the data layer and makes every layer independently testable.
