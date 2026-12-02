'use client';

import { CircleCheck, RotateCcw, Sprout } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Progress } from '@/components/ui/progress';
import { config } from '@/lib/config';
import { formatPercent } from '@/lib/format';
import { cn } from '@/lib/utils';

/** Score below this (and below the pass threshold) reads "Almost there". */
export const ALMOST_THRESHOLD = 60;

export type ScoreBand = 'pass' | 'almost' | 'low';

export function scoreBand(score: number): ScoreBand {
  if (score >= config.passThreshold) return 'pass';
  if (score >= ALMOST_THRESHOLD) return 'almost';
  return 'low';
}

const bandStyle: Record<ScoreBand, { bar: string; text: string; Icon: typeof CircleCheck }> = {
  pass: { bar: 'bg-primary', text: 'text-primary-text', Icon: CircleCheck },
  almost: { bar: 'bg-warning', text: 'text-warning', Icon: RotateCcw },
  // Never red for a low score: we encourage, we don't blame (design.md §1).
  low: { bar: 'bg-muted-foreground', text: 'text-muted-foreground', Icon: Sprout },
};

/**
 * Practice match score (0–100) with a word + icon for the band, so colour never
 * carries the meaning alone. Wrap the result in a SimulatedTag context (R3).
 */
export function ConfidenceMeter({ score, className }: { score: number; className?: string }) {
  const t = useTranslations('common.confidence');
  const locale = useLocale();
  const band = scoreBand(score);
  const { bar, text, Icon } = bandStyle[band];
  const percent = formatPercent(score, locale);

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-end justify-between gap-4">
        <span className="font-semibold text-muted-foreground">{t('label')}</span>
        <span className="text-h2 font-extrabold tabular-nums">{percent}</span>
      </div>
      <Progress value={score} aria-label={`${t('label')}: ${percent}`} indicatorClassName={bar} />
      <span className={cn('inline-flex items-center gap-1.5 font-semibold', text)}>
        <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
        {t(band)}
      </span>
    </div>
  );
}
