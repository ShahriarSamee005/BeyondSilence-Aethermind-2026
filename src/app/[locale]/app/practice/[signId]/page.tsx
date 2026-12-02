import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { freeSigns } from '@/data/signs';
import { PracticeSession } from '@/features/practice/PracticeSession';
import { toAppLocale } from '@/i18n/routing';
import { namedMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string; signId: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return freeSigns.map((s) => ({ signId: s.id }));
}

export async function generateMetadata({ params }: Props) {
  const { signId } = await params;
  const sign = freeSigns.find((s) => s.id === signId);
  return sign ? namedMetadata(params, sign.word, 'practice.meta.sessionDescription') : {};
}

export default async function PracticeSessionPage({ params }: Props) {
  const { locale, signId } = await params;
  setRequestLocale(toAppLocale(locale));
  const sign = freeSigns.find((s) => s.id === signId);
  if (!sign) notFound();
  return <PracticeSession sign={sign} />;
}
