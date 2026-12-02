'use client';

import { Languages } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { LOCALE_STORAGE_KEY, type AppLocale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

/**
 * Switches EN ⇄ বাংলা and stays on the same page.
 * The choice is saved to localStorage (`bs-locale`) for the root `/` redirect.
 */
export function LanguageToggle({ className }: { className?: string }) {
  const t = useTranslations('common.language');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const nextLocale: AppLocale = locale === 'en' ? 'bn' : 'en';

  function switchLocale() {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Storage blocked: the switch still works, it is just not remembered.
    }
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <button
      type="button"
      onClick={switchLocale}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 rounded-md border border-border-strong bg-surface px-4 font-medium text-ink transition-colors hover:bg-surface-2',
        className,
      )}
    >
      <Languages aria-hidden="true" className="size-5" strokeWidth={1.75} />
      <span className="sr-only">{t('label')}: </span>
      <span lang={nextLocale}>{t(nextLocale)}</span>
    </button>
  );
}
