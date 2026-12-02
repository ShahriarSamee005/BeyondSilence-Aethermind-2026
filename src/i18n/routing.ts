import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'bn'],
  defaultLocale: 'en',
  localePrefix: 'always',
});

export type AppLocale = (typeof routing.locales)[number];

/** localStorage key for the learner's language choice (read by the root `/` redirect). */
export const LOCALE_STORAGE_KEY = 'bs-locale';

export function isAppLocale(value: unknown): value is AppLocale {
  return typeof value === 'string' && (routing.locales as readonly string[]).includes(value);
}

/** Narrow a route param to a supported locale (falls back to the default). */
export function toAppLocale(value: string): AppLocale {
  return isAppLocale(value) ? value : routing.defaultLocale;
}
