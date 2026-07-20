import { configureStore } from '@reduxjs/toolkit';
import { container } from '../container';
import { api } from './api';
import authReducer from './auth-slice';
import settingsReducer from './settings-slice';
import type { ThunkExtra } from './thunk-extra';

/** Build a store instance (one per client session). */
export function makeStore() {
  const extra: ThunkExtra = { container };
  return configureStore({
    reducer: {
      auth: authReducer,
      settings: settingsReducer,
      [api.reducerPath]: api.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: { extraArgument: extra },
      }).concat(api.middleware),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
