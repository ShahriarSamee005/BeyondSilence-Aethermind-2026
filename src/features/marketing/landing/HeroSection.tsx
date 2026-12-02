import { ArrowRight, CircleCheck, Languages } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { SimulatedTag } from '@/components/common/SimulatedTag';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { formatPercent } from '@/lib/format';
import { HandLandmarks } from '@/components/common/HandLandmarks';
import { container } from './shared';
import { SplitHeadline } from './SplitHeadline';

/** §6.1 #1 Hero: learning-first headline, two CTAs, the practice camera visual. */
export function HeroSection() {
  const t = useTranslations('landing.hero');

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        className={`${container} grid items-center gap-14 pt-12 pb-20 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pt-20 lg:pb-28`}
      >
        <div className="flex flex-col gap-6">
          <p className="text-small font-semibold text-primary-text">{t('eyebrow')}</p>
          <SplitHeadline
            id="hero-title"
            text={t('title')}
            className="text-display-xl font-extrabold text-balance"
          />
          <p className="max-w-xl text-body-lg font-normal text-muted-foreground">{t('body')}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/app">
                {t('ctaPrimary')}
                <ArrowRight aria-hidden="true" strokeWidth={1.75} />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#institutions">{t('ctaSecondary')}</Link>
            </Button>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

/** Camera frame with tracked hand points, a floating score card and a translate chip. */
function HeroVisual() {
  const t = useTranslations('landing.hero');
  const locale = useLocale();

  return (
    <div role="img" aria-label={t('visualLabel')} className="relative mx-auto w-full max-w-[440px]">
      {/* Breathing green glow behind the frame. */}
      <div className="absolute -inset-10 animate-glow rounded-full bg-primary/25 blur-3xl" />

      {/* The "camera": brand green, constant in both themes, like a real video feed. */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-brand-logo shadow-card">
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/10 to-black/45" />
        <HandLandmarks className="absolute inset-x-[18%] top-[12%] bottom-[14%] m-auto h-[74%]" />
        {/* Viewfinder corners. */}
        <div className="absolute inset-5 rounded-lg">
          <span className="absolute top-0 left-0 size-7 rounded-tl-lg border-t-[3px] border-l-[3px] border-white/70" />
          <span className="absolute top-0 right-0 size-7 rounded-tr-lg border-t-[3px] border-r-[3px] border-white/70" />
          <span className="absolute bottom-0 left-0 size-7 rounded-bl-lg border-b-[3px] border-l-[3px] border-white/70" />
          <span className="absolute right-0 bottom-0 size-7 rounded-br-lg border-r-[3px] border-b-[3px] border-white/70" />
        </div>
        <span className="absolute top-8 left-8 inline-flex items-center gap-2 rounded-sm bg-black/35 px-2.5 py-1 text-small font-semibold text-white">
          <span className="size-2 rounded-full bg-accent" />
          {t('cameraChip')}
        </span>
      </div>

      {/* Floating score card (simulated, so it carries the tag). */}
      <div className="absolute -bottom-8 -left-2 animate-drift sm:-left-10">
        <div className="flex w-56 flex-col gap-2 rounded-lg border border-border bg-surface p-4 shadow-card">
          <div className="flex items-center justify-between gap-2">
            <span className="text-small font-semibold text-muted-foreground">
              {t('scoreLabel')}
            </span>
            <span className="inline-flex items-center gap-1 text-h2 font-extrabold text-primary-text tabular-nums">
              <CircleCheck aria-hidden="true" className="size-6" strokeWidth={1.75} />
              {formatPercent(92, locale)}
            </span>
          </div>
          <span className="font-semibold">{t('scoreNote')}</span>
          <SimulatedTag />
        </div>
      </div>

      {/* Floating translate chip. */}
      <div className="absolute -top-4 -right-1 animate-drift [animation-delay:-3s] sm:-right-8">
        <span className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2.5 font-semibold shadow-card">
          <Languages aria-hidden="true" className="size-5 text-primary-text" strokeWidth={1.75} />
          {t('translateChip')}
        </span>
      </div>
    </div>
  );
}
