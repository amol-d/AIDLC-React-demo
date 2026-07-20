# 06 — State management

**Redux Toolkit + RTK Query**, wired in `apps/app1/lib/store/`.

## Store

`makeStore()` (`store.ts`) composes:

- `authSlice` — the signed-in `User` snapshot; a `logout` async thunk clears the session and
  resets the RTK Query cache.
- `settingsSlice` — the active language.
- the RTK Query `api` reducer + middleware.

The DI container is injected as the thunk `extraArgument`:

```ts
getDefaultMiddleware({ thunk: { extraArgument: { container } } }).concat(api.middleware);
```

## RTK Query as the UI-facing cache

`api.ts` uses `fakeBaseQuery` and defines each endpoint's `queryFn` to call a **use case**
through the injected `extra` — keeping the clean-architecture flow intact while the UI gets
caching/loading/error state for free:

```ts
login: build.mutation<User, LoginInput>({
  queryFn: async (arg, { extra }) => {
    try { return { data: await extra.container.useCases.login.execute(arg) }; }
    catch (e) { return { error: toApiError(e) }; }
  },
}),
```

Components use the generated hooks (`useLoginMutation`, `useGetCurrentUserQuery`) and the
typed `useAppDispatch` / `useAppSelector` (`hooks.ts`). Errors are converted to a
serialisable `ApiError` (RTK Query can't hold class instances).

One feature = one slice and/or RTK Query endpoint group, mirroring the Flutter repo's
one-bloc-per-feature convention.
