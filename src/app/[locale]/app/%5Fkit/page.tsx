import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { KitShowcase } from '@/features/kit/KitShowcase';
import { toAppLocale } from '@/i18n/routing';

// DEV ONLY: the P1 component kit at /[locale]/app/_kit (the %5F folder prefix makes
// the URL start with "_"). Not linked anywhere. Remove or hide before P6.

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'kit' });
  return { title: t('title'), robots: { index: false, follow: false } };
}

export default async function KitPage({ params }: Props) {
  setRequestLocale(toAppLocale((await params).locale));
  return <KitShowcase />;
}
