import type { routing } from '@/i18n/routing';
import type messages from '../messages/en.json';

// Typed locales + message keys for next-intl (missing keys fail `npm run typecheck`).
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
