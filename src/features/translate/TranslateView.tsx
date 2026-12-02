'use client';

import { Hand, Info, ScanLine } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useCallback, useState } from 'react';
import { SimulatedTag } from '@/components/common/SimulatedTag';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { freeSigns, getSign } from '@/data/signs';
import { CameraStage } from '@/features/practice/CameraStage';
import { useAttemptFlow } from '@/features/practice/useAttemptFlow';
import { Link } from '@/i18n/navigation';
import { formatNumber, formatPercent } from '@/lib/format';
import { translate } from '@/services';
import type { Locale, RecognitionResult } from '@/services/types';

/**
 * Translate (design.md §6.12): supporting feature, after Learn and Practice. Recognizes
 * signs from the lesson vocabulary only (said up front). Round 1 is simulated: the mock
 * cycles through the vocabulary. Every result links back into learning.
 */
export function TranslateView() {
  const t = useTranslations('translate');
  const locale = useLocale() as Locale;
  const [result, setResult] = useState<RecognitionResult | null>(null);

  const analyze = useCallback(() => translate.recognize(), []);
  const onResult = useCallback((r: RecognitionResult) => setResult(r), []);
  const { phase, count, start, busy } = useAttemptFlow(analyze, onResult);
  const alt = result?.alternatives[0] && getSign(result.alternatives[0].signId);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-h1 font-extrabold">{t('title')}</h1>
        <p className="max-w-2xl text-muted-foreground">{t('body')}</p>
      </header>

      <p className="flex items-start gap-3 rounded-lg border border-border bg-background-2 p-4">
        <Info
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0 text-primary-text"
          strokeWidth={1.75}
        />
        {t('banner', { count: formatNumber(freeSigns.length, locale) })}
      </p>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
        <div className="flex flex-col gap-4">
          <CameraStage
            phase={phase}
            count={count}
            clip={null}
            label={t('cameraLabel')}
            mode="translate"
          />
          <Button
            size="lg"
            onClick={start}
            disabled={busy}
            loading={phase === 'analyzing'}
            className="w-fit"
          >
            <ScanLine aria-hidden="true" strokeWidth={1.75} />
            {result ? t('again') : t('recognize')}
          </Button>
        </div>

        <Card className="flex flex-col gap-4 p-6" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-h3">{t('resultTitle')}</h2>
            <SimulatedTag />
          </div>
          {result ? (
            <>
              <div className="flex flex-col gap-1">
                <span className="text-display-lg leading-tight font-extrabold">
                  {result.label[locale]}
                </span>
                <span
                  lang={locale === 'en' ? 'bn' : 'en'}
                  className="text-h3 font-semibold text-muted-foreground"
                >
                  {result.label[locale === 'en' ? 'bn' : 'en']}
                </span>
              </div>
              <p className="font-semibold text-primary-text">
                {t('confidence', { percent: formatPercent(result.confidence * 100, locale) })}
              </p>
              {alt && (
                <p className="text-small text-muted-foreground">
                  {t('alternative', { word: alt.word[locale] })}
                </p>
              )}
              <Button asChild variant="secondary" className="w-fit">
                <Link href={`/app/practice/${result.signId}`}>
                  <Hand aria-hidden="true" strokeWidth={1.75} />
                  {t('notRight')}
                </Link>
              </Button>
            </>
          ) : (
            <p className="text-muted-foreground">{t('empty')}</p>
          )}
        </Card>
      </div>
    </div>
  );
}
