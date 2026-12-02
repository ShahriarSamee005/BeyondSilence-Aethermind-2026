'use client';

import { ArrowLeft, Hand, Lock } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { CategoryIcon } from '@/components/common/CategoryIcon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { signsInCategory } from '@/data/signs';
import { Link } from '@/i18n/navigation';
import { formatNumber, formatPercent } from '@/lib/format';
import { masteredCount, statusOf } from '@/lib/progress';
import type { Category, Locale } from '@/services/types';
import { useProgress } from '@/stores/progress';
import { SignStatusBadge } from './SignStatusBadge';

/** A category's lesson list (design.md §6.8): sign, status, best score, Practice →. */
export function CategoryView({ category }: { category: Category }) {
  const t = useTranslations('app');
  const tl = useTranslations('learn');
  const locale = useLocale() as Locale;
  const other: Locale = locale === 'en' ? 'bn' : 'en';
  const map = useProgress((s) => s.signs);
  const list = signsInCategory(category.id);
  const locked = category.tier === 'premium';

  return (
    <div className="flex flex-col gap-8">
      <Link
        href="/app/learn"
        className="inline-flex min-h-11 w-fit items-center gap-2 rounded-md font-semibold text-primary-text underline-offset-4 hover:underline"
      >
        <ArrowLeft aria-hidden="true" className="size-5" strokeWidth={1.75} />
        {tl('allCategories')}
      </Link>

      <header className="flex flex-wrap items-center gap-4">
        <span className="inline-grid size-14 place-items-center rounded-[27%] bg-primary text-primary-foreground">
          <CategoryIcon name={category.icon} className="size-7" />
        </span>
        <div className="flex flex-col gap-1">
          <h1 className="text-h1 font-extrabold">{category.name[locale]}</h1>
          <p className="text-muted-foreground">
            {t('categoryMeta', {
              count: list.length,
              mastered: formatNumber(masteredCount(map, list), locale),
            })}
          </p>
        </div>
      </header>

      {locked && (
        <p className="flex items-start gap-3 rounded-lg border border-dashed border-border-strong bg-background-2 p-4">
          <Lock
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0 text-accent-text"
            strokeWidth={1.75}
          />
          {tl('lockedBanner')}
        </p>
      )}

      <ol className="flex flex-col gap-3">
        {list.map((sign, i) => {
          const progress = map[sign.id];
          const word = sign.word[locale];
          return (
            <li
              key={sign.id}
              className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 shadow-card sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <span className="inline-grid size-12 shrink-0 place-items-center rounded-[27%] bg-brand-logo font-bold text-white tabular-nums">
                  {formatNumber(i + 1, locale)}
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                  {locked ? (
                    <span className="text-h3">{word}</span>
                  ) : (
                    <Link
                      href={`/app/learn/lesson/${sign.id}`}
                      className="text-h3 underline-offset-4 hover:underline"
                    >
                      {word}
                    </Link>
                  )}
                  <span lang={other} className="text-small text-muted-foreground">
                    {sign.word[other]}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {locked ? (
                  <Badge variant="accent">
                    <Lock aria-hidden="true" strokeWidth={1.75} />
                    {t('premium')}
                  </Badge>
                ) : (
                  <>
                    <SignStatusBadge status={statusOf(map, sign.id)} />
                    {progress && progress.attempts > 0 && (
                      <Badge variant="outline" className="tabular-nums">
                        {tl('best', { score: formatPercent(progress.bestScore, locale) })}
                      </Badge>
                    )}
                    <Button asChild variant="secondary" size="sm">
                      <Link
                        href={`/app/practice/${sign.id}`}
                        aria-label={tl('practiceSign', { word })}
                      >
                        <Hand aria-hidden="true" strokeWidth={1.75} />
                        {tl('practice')}
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
