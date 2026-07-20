import en from './locales/en.json';
import hi from './locales/hi.json';

export const supportedLanguages = ['en', 'hi'] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];
export const defaultLanguage: SupportedLanguage = 'en';

/**
 * Translation resources (plain data — no framework import) so this module
 * is safe to pull into React Server Components. The `react-i18next`
 * instance is built in the app (client), see apps/app1/lib/i18n.ts.
 */
export const resources = {
  en: { translation: en },
  hi: { translation: hi },
} as const;

export function isSupportedLanguage(value: string): value is SupportedLanguage {
  return (supportedLanguages as readonly string[]).includes(value);
}
