'use client';

import { ArrowRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { freeSigns } from '@/data/signs';
import { SignStatusBadge } from '@/features/learn/SignStatusBadge';
import { Link } from '@/i18n/navigation';
import { formatPercent } from '@/lib/format';
import { practiceQueue, statusOf } from '@/lib/progress';
import type { Locale, Sign } from '@/services/types';
import { useProgress } from '@/stores/progress';

/** Practice page: what to practice next (learning, then new), then mastered signs to review. */
export function PracticeHub() {
  const t = useTranslations('practice');
  const map = useProgress((s) => s.signs);
  const queue = practiceQueue(map, freeSigns.length);
  const mastered = freeSigns.filter((s) => statusOf(map, s.id) === 'mastered');

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-2">
        <h1 className="text-h1 font-extrabold">{t('hubTitle')}</h1>
        <p className="max-w-2xl text-muted-foreground">{t('hubBody')}</p>
      </header>
      <SignList title={t('toPractice')} id="to-practice" signs={queue} />
      {mastered.length > 0 && <SignList title={t('review')} id="review" signs={mastered} />}
    </div>
  );
}

function SignList({ title, id, signs }: { title: string; id: string; signs: Sign[] }) {
  const t = useTranslations('practice');
  const locale = useLocale() as Locale;
  const map = useProgress((s) => s.signs);

  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-h3">
        {title}
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {signs.map((sign) => {
          const p = map[sign.id];
          return (
            <li key={sign.id}>
              <Link
                href={`/app/practice/${sign.id}`}
                className="group flex h-full items-center justify-between gap-3 rounded-lg border border-border bg-surface p-4 shadow-card transition-colors hover:bg-surface-hover"
              >
                <span className="flex min-w-0 flex-col gap-2">
                  <span className="text-h3">{sign.word[locale]}</span>
                  <span className="flex flex-wrap gap-2">
                    <SignStatusBadge status={statusOf(map, sign.id)} />
                    {p && p.attempts > 0 && (
                      <Badge variant="outline" className="tabular-nums">
                        {t('best', { score: formatPercent(p.bestScore, locale) })}
                      </Badge>
                    )}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary-text transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
