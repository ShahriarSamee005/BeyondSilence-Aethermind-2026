import type { Locale } from '@/services/types';

/** Intl locale tag per app locale. `bn-BD` gives Bangla digits (১২৩). */
export function intlLocale(locale: Locale | string): string {
  return locale === 'bn' ? 'bn-BD' : 'en-US';
}

/** Locale-aware number: `formatNumber(7, 'bn')` → "৭". */
export function formatNumber(
  n: number,
  locale: Locale | string,
  options?: Intl.NumberFormatOptions,
) {
  return new Intl.NumberFormat(intlLocale(locale), options).format(n);
}

/** Locale-aware percent from a 0–100 score: `formatPercent(88, 'bn')` → "৮৮%". */
export function formatPercent(score: number, locale: Locale | string) {
  return formatNumber(score / 100, locale, { style: 'percent', maximumFractionDigits: 0 });
}

/** Locale-aware date (Asia/Dhaka), e.g. for "last practiced". */
export function formatDate(
  date: Date | string,
  locale: Locale | string,
  options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' },
) {
  return new Intl.DateTimeFormat(intlLocale(locale), { timeZone: 'Asia/Dhaka', ...options }).format(
    typeof date === 'string' ? new Date(date) : date,
  );
}
