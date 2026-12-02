import { CircleAlert, Gift, School, Target, UsersRound } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { KpiTile } from '@/components/common/KpiTile';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { demoClassroom } from '@/data/classroom';
import { formatDate, formatNumber, formatPercent } from '@/lib/format';

const STATUS_VARIANT = {
  'on-track': 'primary',
  'needs-help': 'warning',
  inactive: 'neutral',
} as const;

/**
 * Teacher view (design.md §6.14, simple Round 1 version): the B2B proof. One fictional
 * demo class: KPIs, the learner table and the sponsored-seats card (NGO/CSR model).
 */
export function TeacherView() {
  const t = useTranslations('teacher');
  const locale = useLocale();
  const c = demoClassroom;
  const n = (v: number) => formatNumber(v, locale);
  const avg = Math.round(c.students.reduce((sum, s) => sum + s.avgAccuracy, 0) / c.students.length);
  const needHelp = c.students.filter((s) => s.status !== 'on-track').length;

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {c.licensed && (
            <Badge variant="solid">
              <School aria-hidden="true" strokeWidth={1.75} />
              {t('licensed')}
            </Badge>
          )}
          <Badge variant="outline">{t('demoData')}</Badge>
        </div>
        <h1 className="text-h1 font-extrabold">{c.school}</h1>
        <p className="text-muted-foreground">
          {t('subtitle', { className: c.className, count: c.students.length })}
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <li>
          <KpiTile hero icon={UsersRound} label={t('kpiLearners')} value={n(c.students.length)} />
        </li>
        <li>
          <KpiTile icon={Target} label={t('kpiAccuracy')} value={formatPercent(avg, locale)} />
        </li>
        <li>
          <KpiTile icon={CircleAlert} label={t('kpiNeedHelp')} value={n(needHelp)} />
        </li>
        <li>
          <KpiTile icon={Gift} label={t('kpiSponsored')} value={n(c.sponsoredSeats?.count ?? 0)} />
        </li>
      </ul>

      <section aria-labelledby="learners-title" className="flex flex-col gap-4">
        <h2 id="learners-title" className="text-h3">
          {t('tableTitle')}
        </h2>
        <div className="overflow-x-auto rounded-lg border border-border bg-surface shadow-card">
          <table className="w-full min-w-[640px] text-left">
            <thead className="border-b border-border text-small text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t('colName')}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t('colProgress')}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t('colAccuracy')}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t('colActive')}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t('colStatus')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {c.students.map((s) => (
                <tr key={s.id}>
                  <th scope="row" className="px-4 py-3 font-semibold">
                    {s.name}
                  </th>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Progress
                        value={s.progressPct}
                        aria-label={t('progressOf', { name: s.name })}
                        className="w-28"
                      />
                      <span className="text-small tabular-nums">
                        {formatPercent(s.progressPct, locale)}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 tabular-nums">{formatPercent(s.avgAccuracy, locale)}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {formatDate(s.lastActive, locale)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={STATUS_VARIANT[s.status]}>{t(`status.${s.status}`)}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {c.sponsoredSeats && (
        <Card tone="hero" className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
          <span className="inline-grid size-12 shrink-0 place-items-center rounded-[27%] bg-primary text-primary-foreground">
            <Gift aria-hidden="true" className="size-6" strokeWidth={1.75} />
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="text-h3">{t('sponsorTitle')}</h2>
            <p className="text-muted-foreground">
              {t('sponsorBody', {
                count: n(c.sponsoredSeats.count),
                sponsor: c.sponsoredSeats.sponsor,
              })}
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
