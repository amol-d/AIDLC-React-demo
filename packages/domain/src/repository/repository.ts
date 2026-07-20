import type { SupportedLanguage } from '@aidlc/shared';
import type { User } from '../entity/user';

/** Input for {@link Repository.login}. */
export interface LoginParams {
  readonly username: string;
  readonly password: string;
}

/**
 * The single contract the domain depends on. The data layer implements it
 * (RepositoryImpl). Blocs/UI never touch this directly — they go through
 * use cases. Mirrors the Flutter repo's `Repository`.
 */
export interface Repository {
  /** Authenticate and persist the session token; returns the user. */
  login(params: LoginParams): Promise<User>;
  /** Fetch the current user's profile (`/auth/me`). */
  getCurrentUser(): Promise<User>;
  /** Whether a session token is currently persisted. */
  isLoggedIn(): boolean;
  /** Clear the persisted session. */
  logout(): Promise<void>;
  /** Read the persisted language preference. */
  getLanguage(): SupportedLanguage;
  /** Persist the language preference. */
  setLanguage(language: SupportedLanguage): void;
  /** The running app version (e.g. from package.json / env). */
  getAppVersion(): string;
}
