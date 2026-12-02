'use client';

import { ArrowRight, BookOpen, CircleCheck, PartyPopper, RotateCcw, Video } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useCallback, useState } from 'react';
import { ConfidenceMeter } from '@/components/common/ConfidenceMeter';
import { SimulatedTag } from '@/components/common/SimulatedTag';
import { Confetti } from '@/components/motion/Confetti';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { categories } from '@/data/categories';
import { nextFreeSign } from '@/data/signs';
import { Link } from '@/i18n/navigation';
import { formatNumber, formatPercent } from '@/lib/format';
import { attemptClip } from '@/lib/media';
import { cn } from '@/lib/utils';
import { practice } from '@/services';
import type { Locale, PracticeResult, Sign } from '@/services/types';
import { useProgress } from '@/stores/progress';
import { CameraStage } from './CameraStage';
import { useAttemptFlow } from './useAttemptFlow';

/**
 * Practice session (design.md §6.10): sign to the camera, get a match score and tips.
 * Round 1 is scripted: 62 → 75 → 88 (passed). Every result is saved to the progress
 * store and carries the "Demo: simulated" tag.
 */
export function PracticeSession({ sign }: { sign: Sign }) {
  const t = useTranslations('practice');
  const locale = useLocale() as Locale;
  const recordAttempt = useProgress((s) => s.recordAttempt);
  const [results, setResults] = useState<PracticeResult[]>([]);
  const last = results.at(-1);
  const passed = last?.passed ?? false;
  const category = categories.find((c) => c.id === sign.categoryId);
  const next = nextFreeSign(sign.id);
  const other: Locale = locale === 'en' ? 'bn' : 'en';

  const analyze = useCallback(
    () => practice.evaluate(sign.id, results.length + 1),
    [sign.id, results.length],
  );
  const onResult = useCallback(
    (result: PracticeResult) => {
      recordAttempt(result);
      setResults((r) => [...r, result]);
    },
    [recordAttempt],
  );
  const { phase, count, start, busy } = useAttemptFlow(analyze, onResult);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <Link
          href="/app/practice"
          className="inline-flex min-h-11 w-fit items-center rounded-md font-semibold text-primary-text underline-offset-4 hover:underline"
        >
          {t('backToHub')}
        </Link>
        <h1 className="text-h1 font-extrabold">{t('sessionTitle', { word: sign.word[locale] })}</h1>
        <p className="max-w-2xl text-muted-foreground">{t('intro')}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
        <div className="flex flex-col gap-4">
          <CameraStage
            phase={phase}
            count={count}
            clip={attemptClip(sign.id)}
            label={t('cameraLabel')}
            mode="practice"
          />
          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={start} disabled={busy} loading={phase === 'analyzing'}>
              {results.length === 0 ? (
                <Video aria-hidden="true" strokeWidth={1.75} />
              ) : (
                <RotateCcw aria-hidden="true" strokeWidth={1.75} />
              )}
              {results.length === 0 ? t('start') : t('again')}
            </Button>
            <p className="text-small text-muted-foreground">{t('cameraNote')}</p>
          </div>
          {passed && (
            <>
              <Confetti key={results.length} />
              <Card tone="hero" className="flex flex-col gap-4 p-5">
                <div className="flex items-start gap-4">
                  <span className="inline-grid size-12 shrink-0 place-items-center rounded-[27%] bg-primary text-primary-foreground">
                    <PartyPopper aria-hidden="true" className="size-6" strokeWidth={1.75} />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-h3">{t('passedTitle', { word: sign.word[locale] })}</h2>
                    <p className="text-muted-foreground">{t('passedBody')}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button asChild>
                    <Link href="/app/progress">{t('seeProgress')}</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href={`/app/learn/lesson/${next.id}`}>
                      {t('nextSign', { word: next.word[locale] })}
                      <ArrowRight aria-hidden="true" strokeWidth={1.75} />
                    </Link>
                  </Button>
                </div>
              </Card>
            </>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <Card className="flex items-center justify-between gap-4 p-5">
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-small font-semibold text-muted-foreground">{t('target')}</span>
              <span className="text-h2 font-extrabold">{sign.word[locale]}</span>
              <span lang={other} className="text-muted-foreground">
                {sign.word[other]}
                {category && ` · ${category.name[locale]}`}
              </span>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href={`/app/learn/lesson/${sign.id}`}>
                <BookOpen aria-hidden="true" strokeWidth={1.75} />
                {t('watchLesson')}
              </Link>
            </Button>
          </Card>

          <Card className="flex flex-col gap-5 p-5" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-h3">{t('resultTitle')}</h2>
              <SimulatedTag kind="feedback" />
            </div>
            {last ? (
              <>
                <ConfidenceMeter key={results.length} score={last.score} />
                <div className="flex flex-col gap-2">
                  <h3 className="text-body font-bold">{t('feedbackTitle')}</h3>
                  <ul className="flex flex-col gap-2">
                    {last.feedback.map((f) => (
                      <li
                        key={`${f.part}-${f.kind}`}
                        className={cn(
                          'flex items-start gap-3 rounded-md border p-3',
                          f.kind === 'good'
                            ? 'border-primary/40 bg-primary-soft'
                            : 'border-warning/50 bg-surface',
                        )}
                      >
                        {f.kind === 'good' ? (
                          <CircleCheck
                            aria-hidden="true"
                            className="mt-0.5 size-5 shrink-0 text-primary-text"
                            strokeWidth={1.75}
                          />
                        ) : (
                          <RotateCcw
                            aria-hidden="true"
                            className="mt-0.5 size-5 shrink-0 text-warning"
                            strokeWidth={1.75}
                          />
                        )}
                        <span>
                          <span className="sr-only">{t(`feedbackKind.${f.kind}`)}: </span>
                          {f.text[locale]}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <p className="text-muted-foreground">{t('resultEmpty')}</p>
            )}
          </Card>

          <section aria-labelledby="attempts-title" className="flex flex-col gap-2">
            <h2 id="attempts-title" className="text-body font-bold">
              {t('historyTitle')}
            </h2>
            {results.length === 0 ? (
              <p className="text-small text-muted-foreground">{t('historyEmpty')}</p>
            ) : (
              <ol className="flex flex-wrap items-center gap-2">
                {results.map((r, i) => (
                  <li key={i} className="flex items-center gap-2">
                    {i > 0 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 text-muted-foreground"
                        strokeWidth={1.75}
                      />
                    )}
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 font-bold tabular-nums',
                        r.passed ? 'bg-primary text-primary-foreground' : 'bg-background-3',
                      )}
                    >
                      <span className="sr-only">
                        {t('attemptN', { n: formatNumber(i + 1, locale) })}:{' '}
                      </span>
                      {formatPercent(r.score, locale)}
                      {r.passed && (
                        <CircleCheck aria-hidden="true" className="size-4" strokeWidth={2} />
                      )}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
