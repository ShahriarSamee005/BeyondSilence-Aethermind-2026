'use client';

import { Flame } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { formatNumber } from '@/lib/format';
import { useProgress } from '@/stores/progress';

/**
 * TEMPORARY (P0): reads Rina's streak from the progress store.
 * Before rehydration it shows the seed value (same as the server HTML), so there
 * is no hydration mismatch; saved values appear right after mount.
 */
export function StreakPreview() {
  const t = useTranslations('p0.app');
  const locale = useLocale();
  const streakDays = useProgress((s) => s.streakDays);

  return (
    <div className="inline-flex items-center gap-4 rounded-lg border border-border bg-surface-2 p-5">
      <span className="inline-grid size-12 place-items-center rounded-full bg-honey text-on-honey">
        <Flame aria-hidden="true" className="size-6" strokeWidth={1.75} />
      </span>
      <p className="flex flex-col">
        <span className="text-small text-ink-muted">{t('learner')}</span>
        <span className="text-h3 font-semibold tabular-nums">
          {t('streak', { days: formatNumber(streakDays, locale) })}
        </span>
      </p>
    </div>
  );
}
