import Cookies from 'js-cookie';
import { StorageKeys } from '@aidlc/shared';

/** Persists the session access token. */
export interface TokenStorage {
  get(): string | null;
  set(token: string): void;
  clear(): void;
}

/**
 * Cookie-backed token store. A cookie (not localStorage) is used so the
 * SSR `middleware.ts` route guard can read the session on the server.
 * No-ops on the server where `document` is unavailable.
 */
export class CookieTokenStorage implements TokenStorage {
  get(): string | null {
    if (typeof document === 'undefined') return null;
    return Cookies.get(StorageKeys.sessionToken) ?? null;
  }

  set(token: string): void {
    if (typeof document === 'undefined') return;
    Cookies.set(StorageKeys.sessionToken, token, {
      sameSite: 'lax',
      path: '/',
    });
  }

  clear(): void {
    if (typeof document === 'undefined') return;
    Cookies.remove(StorageKeys.sessionToken, { path: '/' });
  }
}

/** In-memory store for tests and non-browser contexts. */
export class InMemoryTokenStorage implements TokenStorage {
  private token: string | null = null;
  get(): string | null {
    return this.token;
  }
  set(token: string): void {
    this.token = token;
  }
  clear(): void {
    this.token = null;
  }
}
