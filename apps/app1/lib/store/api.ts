import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import type { LoginInput, User } from '@aidlc/domain';
import { AppError } from '@aidlc/shared';
import type { ThunkExtra } from './thunk-extra';

/** Serialisable error surfaced to components (RTK Query can't hold class instances). */
export interface ApiError {
  readonly code: string;
  readonly message: string;
}

function toApiError(error: unknown): ApiError {
  if (error instanceof AppError) {
    return { code: error.code, message: error.message };
  }
  return {
    code: 'unknown_error',
    message: error instanceof Error ? error.message : 'Something went wrong',
  };
}

/**
 * RTK Query is the UI-facing cache. Each endpoint's `queryFn` calls a
 * domain use case through the injected container — so the clean-arch
 * flow (use case -> repository -> api -> DTO -> mapper) stays intact
 * while the UI gets caching/loading/error state for free.
 */
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fakeBaseQuery<ApiError>(),
  tagTypes: ['CurrentUser'],
  endpoints: (build) => ({
    login: build.mutation<User, LoginInput>({
      queryFn: async (arg, { extra }) => {
        try {
          const user = await (
            extra as ThunkExtra
          ).container.useCases.login.execute(arg);
          return { data: user };
        } catch (error) {
          return { error: toApiError(error) };
        }
      },
      invalidatesTags: ['CurrentUser'],
    }),
    getCurrentUser: build.query<User, void>({
      queryFn: async (_arg, { extra }) => {
        try {
          const user = await (
            extra as ThunkExtra
          ).container.useCases.getCurrentUser.execute();
          return { data: user };
        } catch (error) {
          return { error: toApiError(error) };
        }
      },
      providesTags: ['CurrentUser'],
    }),
  }),
});

export const { useLoginMutation, useGetCurrentUserQuery } = api;
