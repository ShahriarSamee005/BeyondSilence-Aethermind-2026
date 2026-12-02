import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Locale, LocalizedText } from '@/services/types';

/** Merge Tailwind classes (clsx + tailwind-merge). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Read a `LocalizedText` value for the current locale (falls back to English). */
export function l(text: LocalizedText, locale: Locale | string): string {
  return locale === 'bn' ? text.bn || text.en : text.en;
}
