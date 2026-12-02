'use client';

import { Languages } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { LOCALE_STORAGE_KEY, type AppLocale } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { controlClass } from './control-styles';

/**
 * Switches EN ⇄ বাংলা and stays on the same page.
 * The choice is saved to localStorage (`bs-locale`) for the root `/` redirect.
 */
export function LanguageToggle({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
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
      className={cn(controlClass, compact && 'border-transparent bg-transparent px-3', className)}
    >
      <Languages aria-hidden="true" className="size-5" strokeWidth={1.75} />
      <span className="sr-only">{t('label')}: </span>
      <span lang={nextLocale}>{t(compact ? `${nextLocale}Short` : nextLocale)}</span>
    </button>
  );
}
