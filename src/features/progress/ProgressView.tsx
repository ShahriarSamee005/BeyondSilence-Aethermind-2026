'use client';

import { CalendarCheck, Flame, RotateCcw, Target, Trophy } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { KpiTile } from '@/components/common/KpiTile';
import { ProgressRing } from '@/components/common/ProgressRing';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { freeSigns } from '@/data/signs';
import { SignStatusBadge } from '@/features/learn/SignStatusBadge';
import { Link } from '@/i18n/navigation';
import { formatDate, formatNumber, formatPercent } from '@/lib/format';
import { averageAccuracy, categoryStats, masteredCount, statusOf } from '@/lib/progress';
import { cn } from '@/lib/utils';
import type { Locale } from '@/services/types';
import { resetDemo } from '@/stores/demo';
import { useProgress } from '@/stores/progress';
import { useHydrated } from '@/stores/useHydrated';

/** Progress (design.md §6.13, Round 1 cut): KPIs, this week, category rings, every sign. */
export function ProgressView() {
  const t = useTranslations('progress');
  const tApp = useTranslations('app');
  const locale = useLocale() as Locale;
  const map = useProgress((s) => s.signs);
  const streak = useProgress((s) => s.streakDays);
  const minutes = useProgress((s) => s.minutesToday);
  const goal = useProgress((s) => s.dailyGoalMin);
  const n = (v: number) => formatNumber(v, locale);
  const mastered = masteredCount(map);
  const stats = categoryStats(map);

  function onReset() {
    resetDemo();
    toast.success(t('resetDone'));
  }

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-h1 font-extrabold">{t('title')}</h1>
          <p className="max-w-2xl text-muted-foreground">{t('body')}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onReset}>
          <RotateCcw aria-hidden="true" strokeWidth={1.75} />
          {t('reset')}
        </Button>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <li>
          <KpiTile
            hero
            icon={Trophy}
            label={t('kpiMastered')}
            value={t('ofTotal', { value: n(mastered), total: n(freeSigns.length) })}
          />
        </li>
        <li>
          <KpiTile
            icon={Target}
            label={t('kpiAccuracy')}
            value={formatPercent(averageAccuracy(map), locale)}
          />
        </li>
        <li>
          <KpiTile icon={Flame} label={t('kpiStreak')} value={n(streak)} hint={t('streakHint')} />
        </li>
        <li>
          <KpiTile
            icon={CalendarCheck}
            label={t('kpiToday')}
            value={n(minutes)}
            hint={t('goalHint', { goal: n(goal) })}
          />
        </li>
      </ul>

      <WeekRow streak={streak} />

      <section aria-labelledby="cat-title" className="flex flex-col gap-4">
        <h2 id="cat-title" className="text-h3">
          {t('categoriesTitle')}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {stats.map(({ category, total, mastered: m, pct }) => {
            const name = category.name[locale];
            const locked = category.tier === 'premium';
            return (
              <li key={category.id}>
                <Card className="flex items-center gap-4 p-5">
                  <ProgressRing
                    value={pct}
                    size={72}
                    stroke={8}
                    label={t('ringLabel', { name, mastered: n(m), total: n(total) })}
                  >
                    {formatPercent(pct, locale)}
                  </ProgressRing>
                  <div className="flex flex-col gap-1">
                    <span className="text-h3">{name}</span>
                    {locked ? (
                      <Badge variant="accent">{tApp('premium')}</Badge>
                    ) : (
                      <span className="text-small text-muted-foreground">
                        {t('ofTotal', { value: n(m), total: n(total) })}
                      </span>
                    )}
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="signs-title" className="flex flex-col gap-4">
        <h2 id="signs-title" className="text-h3">
          {t('signsTitle')}
        </h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {freeSigns.map((sign) => {
            const p = map[sign.id];
            return (
              <li
                key={sign.id}
                className="flex items-center justify-between gap-3 rounded-md border border-border bg-surface px-4 py-3"
              >
                <Link
                  href={`/app/learn/lesson/${sign.id}`}
                  className="font-semibold underline-offset-4 hover:underline"
                >
                  {sign.word[locale]}
                </Link>
                <span className="flex items-center gap-2">
                  {p && p.attempts > 0 && (
                    <span className="text-small text-muted-foreground tabular-nums">
                      {formatPercent(p.bestScore, locale)}
                    </span>
                  )}
                  <SignStatusBadge status={statusOf(map, sign.id)} />
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

/** The last 7 days: filled = practiced (from the streak). Day names need the client clock. */
function WeekRow({ streak }: { streak: number }) {
  const t = useTranslations('progress');
  const locale = useLocale();
  const hydrated = useHydrated();
  const today = hydrated ? new Date() : null;
  const days = Array.from({ length: 7 }, (_, i) => {
    const back = 6 - i;
    const date = today ? new Date(today.getTime() - back * 86_400_000) : null;
    return {
      key: back,
      done: back < streak,
      name: date ? formatDate(date, locale, { weekday: 'short' }) : '',
      full: date ? formatDate(date, locale, { weekday: 'long' }) : '',
    };
  });

  return (
    <section aria-labelledby="week-title" className="flex flex-col gap-4">
      <h2 id="week-title" className="text-h3">
        {t('weekTitle')}
      </h2>
      <ol className="grid max-w-xl grid-cols-7 gap-2">
        {days.map((d) => (
          <li key={d.key} className="flex flex-col items-center gap-2">
            <span
              className={cn(
                'inline-grid size-10 place-items-center rounded-full border-2',
                d.done
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border-strong text-muted-foreground',
              )}
            >
              <Flame aria-hidden="true" className="size-5" strokeWidth={1.75} />
            </span>
            <span className="min-h-5 text-small text-muted-foreground" aria-hidden="true">
              {d.name}
            </span>
            {d.full && (
              <span className="sr-only">
                {d.done ? t('dayDone', { day: d.full }) : t('dayMissed', { day: d.full })}
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
