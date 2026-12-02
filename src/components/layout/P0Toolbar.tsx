import { getTranslations } from 'next-intl/server';
import { LanguageToggle } from '@/components/common/LanguageToggle';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { Link } from '@/i18n/navigation';

/**
 * TEMPORARY (P0 only): a minimal top bar for the test pages.
 * Replaced by MarketingNav / AppTopbar in P1.
 */
export async function P0Toolbar() {
  const t = await getTranslations();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background-2/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-md text-h3 font-extrabold tracking-tight text-foreground"
        >
          {t('common.appName')}
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
