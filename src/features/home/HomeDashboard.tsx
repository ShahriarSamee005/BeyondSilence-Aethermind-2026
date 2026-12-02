'use client';

import { ArrowRight, Flame, Hand, MessagesSquare, Play, TrendingUp } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { ProgressRing } from '@/components/common/ProgressRing';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { categories } from '@/data/categories';
import { DEMO_LEARNER_NAME } from '@/data/seed';
import { freeSigns } from '@/data/signs';
import { CategoryGrid } from '@/features/learn/LearnLibrary';
import { SignStatusBadge } from '@/features/learn/SignStatusBadge';
import { Link } from '@/i18n/navigation';
import { formatNumber, formatPercent } from '@/lib/format';
import {
  averageAccuracy,
  continueSign,
  masteredCount,
  practiceQueue,
  statusOf,
} from '@/lib/progress';
import type { Locale } from '@/services/types';
import { useProgress } from '@/stores/progress';

/**
 * Home dashboard (design.md §6.7, simplified for Round 1). Learning first and largest:
 * continue lesson, daily goal, practice today, progress, categories. Translate is last
 * and smallest (rule R1).
 */
export function HomeDashboard() {
  const t = useTranslations('home');
  const locale = useLocale() as Locale;
  const other: Locale = locale === 'en' ? 'bn' : 'en';
  const map = useProgress((s) => s.signs);
  const minutes = useProgress((s) => s.minutesToday);
  const goal = useProgress((s) => s.dailyGoalMin);
  const streak = useProgress((s) => s.streakDays);
  const n = (v: number) => formatNumber(v, locale);

  const current = continueSign(map);
  const category = categories.find((c) => c.id === current.categoryId);
  const queue = practiceQueue(map);
  const mastered = masteredCount(map);
  const goalPct = Math.min(100, Math.round((minutes / goal) * 100));

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <Card tone="hero" className="flex h-full flex-col gap-5 p-6 md:p-8">
            <h1 className="text-h1 font-extrabold">{t('greeting', { name: DEMO_LEARNER_NAME })}</h1>
            <div className="flex flex-col gap-1">
              <span className="text-small font-semibold text-primary-text">
                {t('continueLabel')}
              </span>
              <span className="text-h2">
                {category ? `${category.name[locale]} · ` : ''}
                {current.word[locale]}{' '}
                <span lang={other} className="font-semibold text-muted-foreground">
                  ({current.word[other]})
                </span>
              </span>
            </div>
            <Button asChild size="lg" className="mt-auto w-fit">
              <Link href={`/app/learn/lesson/${current.id}`}>
                <Play aria-hidden="true" strokeWidth={1.75} />
                {t('continueCta')}
              </Link>
            </Button>
          </Card>
        </Reveal>

        <Reveal delay={0.06}>
          <Card className="flex h-full items-center gap-5 p-6">
            <ProgressRing
              value={goalPct}
              size={112}
              stroke={11}
              label={t('goalLabel', { done: n(minutes), goal: n(goal) })}
            >
              <span className="text-h2">{n(minutes)}</span>
              <span className="block text-small font-semibold text-muted-foreground">
                / {n(goal)}
              </span>
            </ProgressRing>
            <div className="flex flex-col gap-2">
              <h2 className="text-h3">{t('goalTitle')}</h2>
              <p className="text-muted-foreground">
                {t('goalValue', { done: n(minutes), goal: n(goal) })}
              </p>
              <span className="inline-flex items-center gap-1.5 font-bold text-primary-text">
                <Flame aria-hidden="true" className="size-5" strokeWidth={1.75} />
                {t('streak', { days: n(streak) })}
              </span>
            </div>
          </Card>
        </Reveal>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <Card className="flex h-full flex-col gap-4 p-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-h3">{t('practiceTitle')}</h2>
              <p className="text-muted-foreground">{t('practiceBody')}</p>
            </div>
            {queue.length === 0 ? (
              <p className="text-muted-foreground">{t('practiceEmpty')}</p>
            ) : (
              <ul className="flex flex-col gap-2">
                {queue.map((sign) => {
                  const p = map[sign.id];
                  return (
                    <li
                      key={sign.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-background-2 p-3"
                    >
                      <span className="flex flex-wrap items-center gap-3">
                        <span className="font-bold">{sign.word[locale]}</span>
                        <SignStatusBadge status={statusOf(map, sign.id)} />
                        {p && p.attempts > 0 && (
                          <span className="text-small text-muted-foreground tabular-nums">
                            {t('best', { score: formatPercent(p.bestScore, locale) })}
                          </span>
                        )}
                      </span>
                      <Button asChild variant="secondary" size="sm">
                        <Link
                          href={`/app/practice/${sign.id}`}
                          aria-label={t('practiceSign', { word: sign.word[locale] })}
                        >
                          <Hand aria-hidden="true" strokeWidth={1.75} />
                          {t('practiceCta')}
                        </Link>
                      </Button>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        </Reveal>

        <Reveal delay={0.06}>
          <Card className="flex h-full flex-col gap-4 p-6">
            <h2 className="inline-flex items-center gap-2 text-h3">
              <TrendingUp
                aria-hidden="true"
                className="size-6 text-primary-text"
                strokeWidth={1.75}
              />
              {t('progressTitle')}
            </h2>
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-muted-foreground">{t('masteredLabel')}</span>
                <span className="text-h2 font-extrabold tabular-nums">
                  {n(mastered)}/{n(freeSigns.length)}
                </span>
              </div>
              <Progress
                value={(mastered / freeSigns.length) * 100}
                aria-label={t('masteredLabel')}
              />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-muted-foreground">{t('accuracyLabel')}</span>
              <span className="text-h3 tabular-nums">
                {formatPercent(averageAccuracy(map), locale)}
              </span>
            </div>
            <Link
              href="/app/progress"
              className="mt-auto inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary-text underline-offset-4 hover:underline"
            >
              {t('progressCta')}
              <ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.75} />
            </Link>
          </Card>
        </Reveal>
      </div>

      <section aria-labelledby="categories-title" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="categories-title" className="text-h3">
            {t('categoriesTitle')}
          </h2>
          <Link
            href="/app/learn"
            className="inline-flex min-h-11 items-center rounded-md font-semibold text-primary-text underline-offset-4 hover:underline"
          >
            {t('seeAll')}
          </Link>
        </div>
        <CategoryGrid />
      </section>

      <Card className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
        <MessagesSquare
          aria-hidden="true"
          className="size-6 shrink-0 text-primary-text"
          strokeWidth={1.75}
        />
        <div className="flex flex-1 flex-col">
          <h2 className="text-body font-bold">{t('translateTitle')}</h2>
          <p className="text-small text-muted-foreground">{t('translateBody')}</p>
        </div>
        <Button asChild variant="outline" size="sm" className="w-fit">
          <Link href="/app/translate">{t('translateCta')}</Link>
        </Button>
      </Card>
    </div>
  );
}
