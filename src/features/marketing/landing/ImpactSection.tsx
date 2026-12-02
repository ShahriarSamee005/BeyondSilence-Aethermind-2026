import { ArrowRight, BookCheck, Building2, TrendingUp, UsersRound } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SdgBadge } from '@/components/common/SdgBadge';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { container, IconTile, SectionHeader, sectionY } from './shared';

const GOALS = [
  { goal: 4, key: 'sdg4' },
  { goal: 10, key: 'sdg10' },
] as const;

const INDICATORS = [
  { key: 'learners', icon: UsersRound },
  { key: 'signs', icon: BookCheck },
  { key: 'accuracy', icon: TrendingUp },
  { key: 'institutions', icon: Building2 },
] as const;

/** §6.1 #8 Impact & SDGs: 4.5 + 10.2 with a reason each, and what we will measure. */
export function ImpactSection() {
  const t = useTranslations('landing.impact');
  return (
    <section aria-labelledby="impact-title" className={`${container} ${sectionY}`}>
      <SectionHeader id="impact-title" eyebrow={t('eyebrow')} title={t('title')} />

      <Stagger as="ul" className="mt-12 grid gap-5 md:grid-cols-2">
        {GOALS.map(({ goal, key }) => (
          <StaggerItem
            as="li"
            key={key}
            className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-6 shadow-card"
          >
            <SdgBadge goal={goal} />
            <h3 className="text-h2 font-extrabold">{t(`${key}.target`)}</h3>
            <p className="font-normal text-muted-foreground">{t(`${key}.reason`)}</p>
          </StaggerItem>
        ))}
      </Stagger>

      <h3 className="mt-14 text-h3">{t('measureTitle')}</h3>
      <Stagger as="ul" className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {INDICATORS.map(({ key, icon }) => (
          <StaggerItem
            as="li"
            key={key}
            className="flex items-start gap-4 rounded-lg border border-border bg-surface p-5"
          >
            <IconTile icon={icon} />
            <div className="flex flex-col gap-1">
              <span className="font-semibold">{t(`${key}.title`)}</span>
              <span className="text-small text-muted-foreground">{t(`${key}.body`)}</span>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <Button asChild variant="ghost" className="mt-8 w-fit">
        <Link href="/impact">
          {t('cta')}
          <ArrowRight aria-hidden="true" strokeWidth={1.75} />
        </Link>
      </Button>
    </section>
  );
}
