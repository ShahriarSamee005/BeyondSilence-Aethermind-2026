'use client';

import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { useSettings } from '@/stores/settings';
import { useHydrated } from '@/stores/useHydrated';
import { controlClass, iconControlClass } from './control-styles';

/**
 * Dark mode on/off. next-themes applies the class; the settings store mirrors the
 * choice. `compact` = 44 px icon button with a tooltip (top bars).
 */
export function ThemeToggle({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const t = useTranslations('common.theme');
  const { resolvedTheme, setTheme } = useTheme();
  const setStoredTheme = useSettings((s) => s.setTheme);
  const hydrated = useHydrated();
  const isDark = hydrated && resolvedTheme === 'dark';
  const Icon = isDark ? Moon : Sun;

  function toggle() {
    const next = isDark ? 'light' : 'dark';
    setTheme(next);
    setStoredTheme(next);
  }

  if (compact) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={isDark}
            aria-label={t('darkMode')}
            className={cn(iconControlClass, className)}
          >
            <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
          </button>
        </TooltipTrigger>
        <TooltipContent>{t('darkMode')}</TooltipContent>
      </Tooltip>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      className={cn(controlClass, className)}
    >
      <Moon aria-hidden="true" className="size-5" strokeWidth={1.75} />
      {t('darkMode')}
    </button>
  );
}
