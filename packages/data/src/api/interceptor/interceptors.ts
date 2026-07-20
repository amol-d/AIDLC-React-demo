import type { AxiosInstance } from 'axios';
import { HeaderConstants } from '@aidlc/shared';
import type { TokenStorage } from '../../storage/token-storage';

/** Sets JSON content-type on every request (mirrors HeaderInterceptor). */
export function applyHeaderInterceptor(http: AxiosInstance): void {
  http.interceptors.request.use((config) => {
    config.headers.set(HeaderConstants.contentType, HeaderConstants.json);
    return config;
  });
}

/** Attaches `Authorization: Bearer <token>` when a session exists. */
export function applyAuthInterceptor(
  http: AxiosInstance,
  tokens: TokenStorage
): void {
  http.interceptors.request.use((config) => {
    const token = tokens.get();
    if (token) {
      config.headers.set(HeaderConstants.authorization, `Bearer ${token}`);
    }
    return config;
  });
}

/** Lightweight request/response logging (dev only). */
export function applyLogInterceptor(http: AxiosInstance): void {
  if (process.env['NODE_ENV'] === 'production') return;
  http.interceptors.request.use((config) => {
    console.debug(`[api] -> ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  });
  http.interceptors.response.use(
    (response) => {
      console.debug(`[api] <- ${response.status} ${response.config.url}`);
      return response;
    },
    (error) => Promise.reject(error)
  );
}
