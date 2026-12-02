import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AudienceSection } from '@/features/marketing/landing/AudienceSection';
import { BrokenSection } from '@/features/marketing/landing/BrokenSection';
import { FeasibilitySection } from '@/features/marketing/landing/FeasibilitySection';
import { FinalCta } from '@/features/marketing/landing/FinalCta';
import { HeroSection } from '@/features/marketing/landing/HeroSection';
import { HowItWorksSection } from '@/features/marketing/landing/HowItWorksSection';
import { ImpactSection } from '@/features/marketing/landing/ImpactSection';
import { InstitutionsTeaser } from '@/features/marketing/landing/InstitutionsTeaser';
import { PricingPreview } from '@/features/marketing/landing/PricingPreview';
import { ProblemSection } from '@/features/marketing/landing/ProblemSection';
import { TeamSection } from '@/features/marketing/landing/TeamSection';
import { toAppLocale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'landing.meta' });
  const title = t('title');
  const description = t('description');
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/`,
      languages: { en: '/en/', bn: '/bn/' },
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: `/${locale}/`,
      locale: locale === 'bn' ? 'bn_BD' : 'en_US',
      images: [{ url: '/brand/og.png', width: 1200, height: 630, alt: t('ogAlt') }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/brand/og.png'] },
  };
}

/**
 * Landing page (design.md §6.1): the pitch, in judging order: problem → why broken →
 * solution → who → money → impact → feasibility → team → CTA. The footer comes from
 * the marketing layout (#12).
 */
export default async function LandingPage({ params }: Props) {
  setRequestLocale(toAppLocale((await params).locale));
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <BrokenSection />
      <HowItWorksSection />
      <AudienceSection />
      <InstitutionsTeaser />
      <PricingPreview />
      <ImpactSection />
      <FeasibilitySection />
      <TeamSection />
      <FinalCta />
    </>
  );
}
