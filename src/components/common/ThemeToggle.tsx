'use client';

import { Moon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import { useSettings } from '@/stores/settings';
import { useHydrated } from '@/stores/useHydrated';

/** Dark mode on/off. next-themes applies the class; the settings store mirrors the choice. */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations('common.theme');
  const { resolvedTheme, setTheme } = useTheme();
  const setStoredTheme = useSettings((s) => s.setTheme);
  const hydrated = useHydrated();
  const isDark = hydrated && resolvedTheme === 'dark';

  function toggle() {
    const next = isDark ? 'light' : 'dark';
    setTheme(next);
    setStoredTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 rounded-md border border-border-strong bg-surface px-4 font-medium text-ink transition-colors hover:bg-surface-2 aria-pressed:bg-surface-2',
        className,
      )}
    >
      <Moon aria-hidden="true" className="size-5" strokeWidth={1.75} />
      {t('darkMode')}
    </button>
  );
}
