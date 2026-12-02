'use client';

import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { DemoRoleSwitch } from '@/components/common/DemoRoleSwitch';
import { iconControlClass } from '@/components/common/control-styles';
import { LanguageToggle } from '@/components/common/LanguageToggle';
import { LogoMark } from '@/components/common/Logo';
import { StreakChip } from '@/components/common/StreakChip';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { useUi } from '@/stores/ui';

/**
 * App top bar (design.md §5.1).
 * Desktop/tablet: search (⌘K) · streak · EN|বাং · theme · Demo as · avatar.
 * Mobile: logo · search icon · streak · EN|বাং · avatar (theme and Demo as live in More).
 */
export function AppTopbar() {
  const t = useTranslations();
  const openCommand = useUi((s) => s.setCommandOpen);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background-2/90 backdrop-blur">
      <div className="flex h-16 items-center gap-2 px-3 md:px-6">
        <Link
          href="/app"
          aria-label={t('common.appName')}
          className="inline-flex min-h-11 items-center rounded-md md:hidden"
        >
          <LogoMark />
        </Link>

        {/* Search: full field from md, icon button on mobile. */}
        <button
          type="button"
          onClick={() => openCommand(true)}
          aria-keyshortcuts="Control+K Meta+K"
          className="hidden min-h-11 w-full max-w-sm items-center gap-3 rounded-md border border-border-strong bg-background-3 px-4 text-left text-muted-foreground transition-colors hover:border-foreground/40 md:flex"
        >
          <Search aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.75} />
          <span className="flex-1 truncate">{t('nav.search')}</span>
          <kbd className="hidden rounded-[8px] border border-border bg-surface px-1.5 py-0.5 font-sans text-small font-semibold lg:inline">
            {t('nav.searchShortcut')}
          </kbd>
        </button>

        <div className="ml-auto flex items-center gap-1 md:gap-2">
          <button
            type="button"
            onClick={() => openCommand(true)}
            aria-label={t('nav.search')}
            className={cn(iconControlClass, 'md:hidden')}
          >
            <Search aria-hidden="true" className="size-5" strokeWidth={1.75} />
          </button>
          <StreakChip />
          <LanguageToggle compact />
          <ThemeToggle compact className="hidden md:inline-grid" />
          <DemoRoleSwitch hideLabel className="hidden xl:inline-flex" />
          <Avatar role="img" className="ml-1 size-10" aria-label={t('common.demoLearner')}>
            <AvatarFallback aria-hidden="true">{t('common.demoLearnerInitial')}</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
