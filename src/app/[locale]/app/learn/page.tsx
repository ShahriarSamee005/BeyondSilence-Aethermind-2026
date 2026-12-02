import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CategoryGrid } from '@/features/learn/LearnLibrary';
import { toAppLocale } from '@/i18n/routing';
import { appMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => appMetadata(params, 'learn');

export default async function LearnPage({ params }: Props) {
  setRequestLocale(toAppLocale((await params).locale));
  const t = await getTranslations('learn');
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-h1 font-extrabold">{t('title')}</h1>
        <p className="max-w-2xl text-muted-foreground">{t('body')}</p>
      </header>
      <CategoryGrid />
    </div>
  );
}
