'use client';

import { Flame } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { formatNumber } from '@/lib/format';
import { cn } from '@/lib/utils';
import { useProgress } from '@/stores/progress';

/**
 * Streak in the top bar: flame + number, with the full phrase for screen readers.
 * Before rehydration it shows the seed value, which matches the server HTML.
 */
export function StreakChip({ className }: { className?: string }) {
  const t = useTranslations('common.streak');
  const locale = useLocale();
  const days = useProgress((s) => s.streakDays);
  const n = formatNumber(days, locale);

  return (
    <span
      className={cn(
        'inline-flex min-h-11 items-center gap-1.5 rounded-md bg-primary-soft px-3 font-extrabold text-primary-text tabular-nums',
        className,
      )}
    >
      <Flame aria-hidden="true" className="size-5" strokeWidth={1.75} />
      <span aria-hidden="true">{n}</span>
      <span className="sr-only">{t('label', { days: n })}</span>
    </span>
  );
}
