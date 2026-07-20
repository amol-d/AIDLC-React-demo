'use client';

import i18next, { type i18n as I18nInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';
import {
  defaultLanguage,
  resources,
  type SupportedLanguage,
} from '@aidlc/shared';

/**
 * Build an isolated react-i18next instance from the shared resources.
 * Kept in the app (client boundary) so `packages/shared` stays free of
 * client-only imports and safe for Server Components.
 */
export function createI18n(
  language: SupportedLanguage = defaultLanguage
): I18nInstance {
  const instance = i18next.createInstance();
  void instance.use(initReactI18next).init({
    resources,
    lng: language,
    fallbackLng: defaultLanguage,
    interpolation: { escapeValue: false },
  });
  return instance;
}

/**
 * Single instance for the app, seeded with the default language to keep
 * SSR and the first client render in sync; the persisted preference is
 * applied after mount (see Providers).
 */
export const i18n = createI18n();
