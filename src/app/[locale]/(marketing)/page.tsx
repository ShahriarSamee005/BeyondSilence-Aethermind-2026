import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LanguageToggle } from '@/components/common/LanguageToggle';
import { ReduceMotionSwitch } from '@/components/common/ReduceMotionSwitch';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { P0Toolbar } from '@/components/layout/P0Toolbar';
import { HoverCard } from '@/features/marketing/p0/HoverCard';
import { ScrollRevealDemo } from '@/features/marketing/p0/ScrollRevealDemo';
import { toAppLocale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

// TEMPORARY P0 test page: replaced by the real landing page in P2.

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'p0.meta' });
  return { title: t('title'), description: t('description') };
}

const SWATCHES = [
  { token: 'background', label: 'background', className: 'bg-background' },
  { token: 'background-2', label: 'background2', className: 'bg-background-2' },
  { token: 'background-3', label: 'background3', className: 'bg-background-3' },
  { token: 'surface', label: 'surface', className: 'bg-surface' },
  { token: 'surface-hover', label: 'surfaceHover', className: 'bg-surface-hover' },
  { token: 'border', label: 'border', className: 'bg-border' },
  { token: 'border-strong', label: 'borderStrong', className: 'bg-border-strong' },
  { token: 'foreground', label: 'foreground', className: 'bg-foreground' },
  { token: 'muted-foreground', label: 'mutedForeground', className: 'bg-muted-foreground' },
  { token: 'subtle-foreground', label: 'subtleForeground', className: 'bg-subtle-foreground' },
  { token: 'primary', label: 'primary', className: 'bg-primary' },
  { token: 'primary-hover', label: 'primaryHover', className: 'bg-primary-hover' },
  { token: 'primary-text', label: 'primaryText', className: 'bg-primary-text' },
  { token: 'primary-soft', label: 'primarySoft', className: 'bg-primary-soft' },
  { token: 'accent', label: 'accent', className: 'bg-accent' },
  { token: 'accent-text', label: 'accentText', className: 'bg-accent-text' },
  { token: 'accent-soft', label: 'accentSoft', className: 'bg-accent-soft' },
  { token: 'warning', label: 'warning', className: 'bg-warning' },
  { token: 'brand-logo', label: 'brandLogo', className: 'bg-brand-logo' },
] as const;

const section = 'flex min-h-dvh flex-col justify-center gap-8 py-24';
const card = 'rounded-lg border border-border bg-surface shadow-card';

export default async function P0TestPage({ params }: Props) {
  const locale = toAppLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations('p0');

  return (
    <>
      <P0Toolbar />
      <main id="main" className="mx-auto max-w-[1200px] px-4">
        {/* 1: Hero + controls */}
        <section className={section} aria-labelledby="p0-hero">
          <p className="text-small font-semibold text-primary-text">{t('hero.eyebrow')}</p>
          <h1 id="p0-hero" className="max-w-4xl text-display-xl font-extrabold">
            {t('hero.title')}
          </h1>
          <p className="max-w-2xl text-body-lg font-normal text-muted-foreground">
            {t('hero.body')}
          </p>

          <div className={cn(card, 'flex flex-col gap-4 rounded-xl p-6')}>
            <h2 className="text-h3">{t('controls.title')}</h2>
            <p className="text-muted-foreground">{t('controls.body')}</p>
            <div className="flex flex-wrap items-start gap-3">
              <LanguageToggle />
              <ThemeToggle />
              <ReduceMotionSwitch />
            </div>
          </div>
        </section>

        {/* 2: Type + colour tokens */}
        <section className={section} aria-labelledby="p0-type">
          <h2 id="p0-type" className="text-h1 font-extrabold">
            {t('type.title')}
          </h2>
          <p className="text-display-lg font-extrabold">{t('type.display')}</p>
          <p className="max-w-2xl text-body-lg font-normal">{t('type.body')}</p>

          <h3 className="text-h2">{t('tokens.title')}</h3>
          <p className="text-muted-foreground">{t('tokens.body')}</p>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {SWATCHES.map((swatch) => (
              <li key={swatch.token} className="flex flex-col gap-2">
                <span
                  aria-hidden="true"
                  className={cn('block h-16 rounded-md border border-border', swatch.className)}
                />
                <code className="text-small font-semibold">--{swatch.token}</code>
                <span className="text-small text-muted-foreground">
                  {t(`tokens.${swatch.label}`)}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* 3: GSAP ScrollTrigger reveal (Learn, Practice, Translate) */}
        <section className={section} aria-labelledby="p0-scroll">
          <h2 id="p0-scroll" className="text-h1 font-extrabold">
            {t('scroll.title')}
          </h2>
          <p className="max-w-2xl text-muted-foreground">{t('scroll.body')}</p>
          <ScrollRevealDemo>
            <ol className="grid gap-4 md:grid-cols-4">
              <li data-reveal className={cn(card, 'p-6')}>
                <h3 className="text-h3">{t('scroll.learn.title')}</h3>
                <p className="mt-2 text-muted-foreground">{t('scroll.learn.body')}</p>
              </li>
              {/* Practice is the hero step: primary-soft fill with a 1.5px primary border. */}
              <li
                data-reveal
                className="rounded-xl border-[1.5px] border-primary bg-primary-soft p-8 shadow-card md:col-span-2"
              >
                <h3 className="text-h2">{t('scroll.practice.title')}</h3>
                <p className="mt-2 text-body-lg">{t('scroll.practice.body')}</p>
              </li>
              <li data-reveal className={cn(card, 'p-6')}>
                <h3 className="text-h3">{t('scroll.translate.title')}</h3>
                <p className="mt-2 text-muted-foreground">{t('scroll.translate.body')}</p>
              </li>
            </ol>
          </ScrollRevealDemo>
        </section>

        {/* 4: Motion hover card */}
        <section className={section} aria-labelledby="p0-hover">
          <h2 id="p0-hover" className="text-h1 font-extrabold">
            {t('hover.title')}
          </h2>
          <p className="max-w-2xl text-muted-foreground">{t('hover.body')}</p>
          <HoverCard title={t('hover.cardTitle')} body={t('hover.cardBody')} />
        </section>
      </main>
    </>
  );
}
