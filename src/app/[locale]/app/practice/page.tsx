import { setRequestLocale } from 'next-intl/server';
import { PracticeHub } from '@/features/practice/PracticeHub';
import { toAppLocale } from '@/i18n/routing';
import { appMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => appMetadata(params, 'practice');

export default async function PracticePage({ params }: Props) {
  setRequestLocale(toAppLocale((await params).locale));
  return <PracticeHub />;
}
