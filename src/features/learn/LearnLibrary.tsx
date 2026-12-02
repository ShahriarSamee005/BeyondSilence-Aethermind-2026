'use client';

import { ArrowRight, Lock } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { CategoryIcon } from '@/components/common/CategoryIcon';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Link } from '@/i18n/navigation';
import { formatNumber } from '@/lib/format';
import { categoryStats } from '@/lib/progress';
import { cn } from '@/lib/utils';
import type { Locale } from '@/services/types';
import { useProgress } from '@/stores/progress';

/** Category cards: icon, name, "6 signs · 2 mastered", progress bar, Premium lock. */
export function CategoryGrid({ className }: { className?: string }) {
  const t = useTranslations('app');
  const locale = useLocale() as Locale;
  const map = useProgress((s) => s.signs);
  const stats = categoryStats(map);

  return (
    <Stagger as="ul" className={cn('grid gap-4 sm:grid-cols-2 xl:grid-cols-3', className)}>
      {stats.map(({ category, total, mastered, pct }) => {
        const locked = category.tier === 'premium';
        const name = category.name[locale];
        return (
          <StaggerItem as="li" key={category.id}>
            <Link
              href={`/app/learn/${category.id}`}
              className={cn(
                'group flex h-full flex-col gap-4 rounded-lg border p-5 shadow-card transition-[background-color,translate] duration-150 hover:-translate-y-0.5',
                locked
                  ? 'border-dashed border-border-strong bg-background-2'
                  : 'border-border bg-surface hover:bg-surface-hover',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-grid size-12 place-items-center rounded-[27%] border-[1.5px] border-primary/50 bg-primary-soft text-primary-text">
                  <CategoryIcon name={category.icon} className="size-6" />
                </span>
                {locked && (
                  <Badge variant="accent">
                    <Lock aria-hidden="true" strokeWidth={1.75} />
                    {t('premium')}
                  </Badge>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-h3">{name}</span>
                <span className="text-small text-muted-foreground">
                  {t('categoryMeta', {
                    count: total,
                    mastered: formatNumber(mastered, locale),
                  })}
                </span>
              </div>
              {locked ? (
                <span className="text-small text-muted-foreground">{t('lockedNote')}</span>
              ) : (
                <Progress value={pct} aria-label={t('categoryProgress', { name })} />
              )}
              <span className="mt-auto inline-flex items-center gap-1.5 font-semibold text-primary-text">
                {t('openCategory')}
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </span>
            </Link>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
