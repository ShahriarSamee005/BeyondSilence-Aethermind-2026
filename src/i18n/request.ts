import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  // Static export: no middleware. The locale comes from `setRequestLocale()`
  // in every [locale] layout/page; anything else falls back to the default.
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  return {
    locale,
    timeZone: 'Asia/Dhaka',
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
