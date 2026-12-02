'use client';

import { ArrowLeft, ArrowRight, Hand, Lightbulb, ListOrdered, TriangleAlert } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { categories } from '@/data/categories';
import { nextFreeSign } from '@/data/signs';
import { Link } from '@/i18n/navigation';
import { formatPercent } from '@/lib/format';
import { statusOf } from '@/lib/progress';
import type { Locale, Sign } from '@/services/types';
import { useProgress } from '@/stores/progress';
import { SignStatusBadge } from './SignStatusBadge';
import { SignVideoPlayer } from './SignVideoPlayer';

/**
 * Lesson detail (design.md §6.9): the sign video with speed and mirror, the written
 * steps (from our signers only), then "Practice this sign" and the next lesson.
 */
export function LessonView({ sign }: { sign: Sign }) {
  const t = useTranslations('lesson');
  const locale = useLocale() as Locale;
  const other: Locale = locale === 'en' ? 'bn' : 'en';
  const progress = useProgress((s) => s.signs[sign.id]);
  const status = useProgress((s) => statusOf(s.signs, sign.id));
  const category = categories.find((c) => c.id === sign.categoryId);
  const next = nextFreeSign(sign.id);
  const mistake = sign.commonMistake[locale];
  const tip = sign.memoryTip[locale];

  return (
    <div className="flex flex-col gap-8">
      {category && (
        <Link
          href={`/app/learn/${category.id}`}
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-md font-semibold text-primary-text underline-offset-4 hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="size-5" strokeWidth={1.75} />
          {category.name[locale]}
        </Link>
      )}

      <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-start">
        <SignVideoPlayer sign={sign} className="lg:sticky lg:top-24" />

        <div className="flex flex-col gap-6">
          <header className="flex flex-col gap-3">
            <h1 className="text-display-lg font-extrabold">{sign.word[locale]}</h1>
            <p lang={other} className="text-h3 font-semibold text-muted-foreground">
              {sign.word[other]}
            </p>
            <div className="flex flex-wrap gap-2">
              <SignStatusBadge status={status} />
              {progress && progress.attempts > 0 && (
                <Badge variant="outline">
                  {t('bestScore', { score: formatPercent(progress.bestScore, locale) })}
                </Badge>
              )}
              <Badge variant="outline">{t(`difficulty.${sign.difficulty}`)}</Badge>
            </div>
          </header>

          <section aria-labelledby="steps-title" className="flex flex-col gap-3">
            <h2 id="steps-title" className="inline-flex items-center gap-2 text-h3">
              <ListOrdered
                aria-hidden="true"
                className="size-6 text-primary-text"
                strokeWidth={1.75}
              />
              {t('stepsTitle')}
            </h2>
            {sign.steps.length > 0 ? (
              <ol className="flex flex-col gap-2">
                {sign.steps.map((step, i) => (
                  <li key={i} className="flex gap-3 rounded-md bg-background-2 p-3">
                    <span className="inline-grid size-7 shrink-0 place-items-center rounded-full bg-primary-soft font-bold text-primary-text">
                      {i + 1}
                    </span>
                    {step.text[locale]}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="rounded-md border border-dashed border-border-strong bg-background-2 p-4 text-muted-foreground">
                {t('stepsPending')}
              </p>
            )}
          </section>

          {mistake && (
            <Card className="flex gap-3 p-4">
              <TriangleAlert
                aria-hidden="true"
                className="size-6 shrink-0 text-warning"
                strokeWidth={1.75}
              />
              <p>
                <span className="font-bold">{t('mistake')}: </span>
                {mistake}
              </p>
            </Card>
          )}
          {tip && (
            <Card className="flex gap-3 p-4">
              <Lightbulb
                aria-hidden="true"
                className="size-6 shrink-0 text-primary-text"
                strokeWidth={1.75}
              />
              <p>
                <span className="font-bold">{t('tip')}: </span>
                {tip}
              </p>
            </Card>
          )}

          <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg">
              <Link href={`/app/practice/${sign.id}`}>
                <Hand aria-hidden="true" strokeWidth={1.75} />
                {t('practiceCta')}
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <Link href={`/app/learn/lesson/${next.id}`}>
                {t('next', { word: next.word[locale] })}
                <ArrowRight aria-hidden="true" strokeWidth={1.75} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
