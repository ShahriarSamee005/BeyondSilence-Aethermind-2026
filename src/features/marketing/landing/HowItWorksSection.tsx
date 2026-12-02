import { BookOpen, Camera, Languages, Play } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { ConfidenceMeter } from '@/components/common/ConfidenceMeter';
import { SimulatedTag } from '@/components/common/SimulatedTag';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { Badge } from '@/components/ui/badge';
import { formatNumber, formatPercent } from '@/lib/format';
import { cn } from '@/lib/utils';
import { HandLandmarks } from '@/components/common/HandLandmarks';
import { container, IconTile, SectionHeader, sectionY } from './shared';

/**
 * §6.1 #4 How it works: Learn → Practice (the biggest) → Translate (smaller, last).
 * The previews are small live mockups built from our own components, not screenshots.
 * (Cut from plan P2: the horizontal pin; it is a responsive grid instead.)
 */
export function HowItWorksSection() {
  const t = useTranslations('landing.how');
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className={`${container} ${sectionY} scroll-mt-20`}
    >
      <SectionHeader id="how-title" eyebrow={t('eyebrow')} title={t('title')} body={t('body')} />
      <Stagger as="ol" className="mt-12 grid items-start gap-5 lg:grid-cols-[1fr_1.35fr_0.85fr]">
        <Step n={1} icon={BookOpen} k="learn">
          <LearnPreview />
        </Step>
        <Step n={2} icon={Camera} k="practice" hero>
          <PracticePreview />
        </Step>
        <Step n={3} icon={Languages} k="translate">
          <TranslatePreview />
        </Step>
      </Stagger>
    </section>
  );
}

function Step({
  n,
  icon,
  k,
  hero = false,
  children,
}: {
  n: number;
  icon: typeof BookOpen;
  k: 'learn' | 'practice' | 'translate';
  hero?: boolean;
  children: React.ReactNode;
}) {
  const t = useTranslations('landing.how');
  const locale = useLocale();
  return (
    <StaggerItem
      as="li"
      className={cn(
        'flex flex-col gap-5 rounded-xl border p-6 shadow-card',
        hero ? 'border-[1.5px] border-primary bg-primary-soft lg:p-8' : 'border-border bg-surface',
      )}
    >
      <div className="flex items-center gap-3">
        <IconTile icon={icon} solid={hero} />
        <span className="text-small font-semibold text-muted-foreground">
          {t('stepLabel', { n: formatNumber(n, locale) })}
        </span>
        {hero && (
          <Badge variant="solid" className="ml-auto">
            {t('practice.badge')}
          </Badge>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className={cn('font-extrabold', hero ? 'text-h1' : 'text-h2')}>{t(`${k}.title`)}</h3>
        <p className="font-normal text-muted-foreground">{t(`${k}.body`)}</p>
      </div>
      {children}
    </StaggerItem>
  );
}

/** A lesson card: the sign video with speed chips, and its numbered steps. */
function LearnPreview() {
  const t = useTranslations('landing.how.learn');
  const locale = useLocale();
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-background-2 p-3">
      <div className="relative grid aspect-video place-items-center overflow-hidden rounded-md bg-brand-logo">
        <HandLandmarks className="h-[85%] opacity-80" />
        <span className="absolute inline-grid size-11 place-items-center rounded-full bg-white/90 text-brand-logo">
          <Play aria-hidden="true" className="size-5 translate-x-px" strokeWidth={2} />
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold">{t('sign')}</span>
        <span className="flex gap-1 text-small font-semibold" aria-hidden="true">
          {[0.5, 0.75, 1].map((s) => (
            <span
              key={s}
              className={cn(
                'rounded-sm px-1.5 py-0.5',
                s === 0.75 ? 'bg-primary text-primary-foreground' : 'bg-background-3',
              )}
            >
              {formatNumber(s, locale)}×
            </span>
          ))}
        </span>
      </div>
      <p className="text-small text-muted-foreground">{t('steps')}</p>
    </div>
  );
}

/** The practice camera, a score and one encouraging tip. Simulated, so tagged. */
function PracticePreview() {
  const t = useTranslations('landing.how.practice');
  return (
    <div className="grid gap-4 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] sm:items-center">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-brand-logo">
        <HandLandmarks className="absolute inset-0 m-auto h-[82%]" />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-sm bg-black/35 px-2 py-0.5 text-small font-semibold text-white">
          <span className="size-2 rounded-full bg-accent" />
          {t('camera')}
        </span>
      </div>
      <div className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4">
        <ConfidenceMeter score={88} />
        <p className="font-semibold">{t('tip')}</p>
        <SimulatedTag kind="feedback" />
      </div>
    </div>
  );
}

/** A translate result in the honest "we think this means…" voice. */
function TranslatePreview() {
  const t = useTranslations('landing.how.translate');
  const locale = useLocale();
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border bg-background-2 p-4">
      <span className="text-small font-semibold text-muted-foreground">{t('resultLabel')}</span>
      <span className="text-h2 font-extrabold">{t('resultWord')}</span>
      <span className="text-small font-semibold text-primary-text">
        {t('sure', { percent: formatPercent(92, locale) })}
      </span>
      <SimulatedTag className="mt-1" />
    </div>
  );
}
