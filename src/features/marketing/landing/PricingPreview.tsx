import { ArrowRight, Check, HeartHandshake } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { plans } from '@/data/plans';
import { Link } from '@/i18n/navigation';
import { formatNumber } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Locale, Plan } from '@/services/types';
import { container, IconTile, SectionHeader, sectionY } from './shared';

/** §6.1 #7 Pricing preview: the three plans from data/plans.ts + the sponsor strip. */
export function PricingPreview() {
  const t = useTranslations('landing.pricing');
  const locale = useLocale() as Locale;
  const cards = plans.filter((p) => p.id !== 'sponsor');
  const sponsor = plans.find((p) => p.id === 'sponsor');

  const price = (p: Plan) => {
    if (p.id === 'institution') return t('institutionPrice');
    if (p.priceMonthlyBdt == null) return t('priceSoon');
    return `৳${formatNumber(p.priceMonthlyBdt, locale)}`;
  };

  return (
    <section aria-labelledby="pricing-title" className="bg-background-2">
      <div className={`${container} ${sectionY}`}>
        <SectionHeader
          id="pricing-title"
          eyebrow={t('eyebrow')}
          title={t('title')}
          body={t('body')}
        />
        <Stagger as="ul" className="mt-12 grid gap-5 md:grid-cols-3">
          {cards.map((p) => (
            <StaggerItem
              as="li"
              key={p.id}
              className={cn(
                'flex flex-col gap-5 rounded-xl border p-6 shadow-card',
                p.highlight
                  ? 'border-[1.5px] border-primary bg-primary-soft'
                  : 'border-border bg-surface',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-h3">{p.name[locale]}</h3>
                {p.highlight && <Badge variant="solid">{t('popular')}</Badge>}
              </div>
              <p
                className={cn(
                  'font-extrabold',
                  p.priceMonthlyBdt == null ? 'text-h3 text-balance' : 'text-h1 tabular-nums',
                )}
              >
                {price(p)}
              </p>
              <ul className="flex flex-col gap-2.5">
                {p.features.map((f) => (
                  <li key={f.en} className="flex items-start gap-2">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-5 shrink-0 text-primary-text"
                      strokeWidth={2}
                    />
                    <span>{f[locale]}</span>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>

        {sponsor && (
          <div className="mt-5 flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-card md:flex-row md:items-center">
            <IconTile icon={HeartHandshake} />
            <div className="flex flex-1 flex-col gap-1">
              <h3 className="text-h3">{sponsor.name[locale]}</h3>
              <p className="font-normal text-muted-foreground">{t('sponsorBody')}</p>
            </div>
            <Button asChild variant="outline" className="w-fit">
              <Link href="/institutions">{t('sponsorCta')}</Link>
            </Button>
          </div>
        )}

        <Button asChild variant="ghost" className="mt-8 w-fit">
          <Link href="/pricing">
            {t('cta')}
            <ArrowRight aria-hidden="true" strokeWidth={1.75} />
          </Link>
        </Button>
      </div>
    </section>
  );
}
