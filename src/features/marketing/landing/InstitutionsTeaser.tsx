import { ArrowRight, Gift, Target, UsersRound } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Reveal } from '@/components/motion/Reveal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { demoClassroom } from '@/data/classroom';
import { Link } from '@/i18n/navigation';
import { formatNumber, formatPercent } from '@/lib/format';
import { container, SectionHeader, sectionY } from './shared';

const STATUS_VARIANT = {
  'on-track': 'primary',
  'needs-help': 'warning',
  inactive: 'neutral',
} as const;

/** §6.1 #6 For institutions: pitch line + a mini teacher dashboard (fictional demo data). */
export function InstitutionsTeaser() {
  const t = useTranslations('landing.institutions');
  const locale = useLocale();
  const c = demoClassroom;
  const avg = Math.round(c.students.reduce((sum, s) => sum + s.avgAccuracy, 0) / c.students.length);

  const kpis = [
    { icon: UsersRound, label: t('kpiLearners'), value: formatNumber(c.students.length, locale) },
    { icon: Target, label: t('kpiAccuracy'), value: formatPercent(avg, locale) },
    {
      icon: Gift,
      label: t('kpiSponsored'),
      value: formatNumber(c.sponsoredSeats?.count ?? 0, locale),
    },
  ];

  return (
    <section
      id="institutions"
      aria-labelledby="inst-title"
      className={`${container} ${sectionY} scroll-mt-20`}
    >
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-6">
          <SectionHeader
            id="inst-title"
            eyebrow={t('eyebrow')}
            title={t('title')}
            body={t('body')}
          />
          <Button asChild size="lg" variant="secondary" className="w-fit">
            <Link href="/app/teacher">
              {t('cta')}
              <ArrowRight aria-hidden="true" strokeWidth={1.75} />
            </Link>
          </Button>
        </div>

        <Reveal>
          <figure
            aria-label={t('previewLabel')}
            className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 shadow-card md:p-6"
          >
            <figcaption className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex flex-col">
                <span className="text-h3">{c.className}</span>
                <span className="text-small text-muted-foreground">{c.school}</span>
              </span>
              <Badge variant="outline">{t('demoData')}</Badge>
            </figcaption>

            <dl className="grid grid-cols-3 gap-3">
              {kpis.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex flex-col gap-1 rounded-md bg-background-2 p-3">
                  <dt className="flex items-start gap-1.5 text-small font-semibold text-muted-foreground">
                    <Icon
                      aria-hidden="true"
                      className="mt-0.5 hidden size-4 shrink-0 sm:block"
                      strokeWidth={1.75}
                    />
                    <span className="min-w-0 leading-tight">{label}</span>
                  </dt>
                  <dd className="text-h2 font-extrabold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>

            <ul className="flex flex-col divide-y divide-border">
              {c.students.slice(0, 4).map((s) => (
                <li
                  key={s.id}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 py-3 sm:grid-cols-[9rem_1fr_auto]"
                >
                  <span className="truncate font-semibold">{s.name}</span>
                  <Progress
                    value={s.progressPct}
                    aria-label={t('progressOf', { name: s.name })}
                    className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-auto"
                  />
                  <Badge variant={STATUS_VARIANT[s.status]} className="justify-self-end">
                    {t(`status.${s.status}`)}
                  </Badge>
                </li>
              ))}
            </ul>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
