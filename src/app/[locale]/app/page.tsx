import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { P0Toolbar } from '@/components/layout/P0Toolbar';
import { StreakPreview } from '@/features/progress/p0/StreakPreview';
import { Link } from '@/i18n/navigation';
import { toAppLocale } from '@/i18n/routing';

// TEMPORARY P0 placeholder: replaced by the Home dashboard in P3.

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'p0.app.meta' });
  return { title: t('title'), description: t('description') };
}

export default async function AppPlaceholderPage({ params }: Props) {
  const locale = toAppLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations('p0.app');

  return (
    <>
      <P0Toolbar />
      <main id="main" className="mx-auto flex max-w-[1320px] flex-col gap-6 px-4 py-16">
        <h1 className="text-h1 font-extrabold">{t('title')}</h1>
        <p className="max-w-2xl text-muted-foreground">{t('body')}</p>
        <StreakPreview />
        <Link
          href="/"
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-md font-semibold text-primary-text underline underline-offset-4"
        >
          <ArrowLeft aria-hidden="true" className="size-5" strokeWidth={1.75} />
          {t('back')}
        </Link>
      </main>
    </>
  );
}
