import {
  defaultLanguage,
  isSupportedLanguage,
  StorageKeys,
  type SupportedLanguage,
} from '@aidlc/shared';

/** Persists non-sensitive user preferences. */
export interface PreferenceStorage {
  getLanguage(): SupportedLanguage;
  setLanguage(language: SupportedLanguage): void;
}

/** localStorage-backed preferences; falls back to defaults on the server. */
export class LocalStoragePreferenceStorage implements PreferenceStorage {
  getLanguage(): SupportedLanguage {
    if (typeof window === 'undefined') return defaultLanguage;
    const value = window.localStorage.getItem(StorageKeys.language);
    return value && isSupportedLanguage(value) ? value : defaultLanguage;
  }

  setLanguage(language: SupportedLanguage): void {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(StorageKeys.language, language);
  }
}

/** In-memory preferences for tests. */
export class InMemoryPreferenceStorage implements PreferenceStorage {
  private language: SupportedLanguage = defaultLanguage;
  getLanguage(): SupportedLanguage {
    return this.language;
  }
  setLanguage(language: SupportedLanguage): void {
    this.language = language;
  }
}
