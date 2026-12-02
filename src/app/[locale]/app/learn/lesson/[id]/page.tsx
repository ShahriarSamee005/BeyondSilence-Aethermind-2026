import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { freeSigns } from '@/data/signs';
import { LessonView } from '@/features/learn/LessonView';
import { toAppLocale } from '@/i18n/routing';
import { namedMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string; id: string }> };

/** Lessons are pre-built for the free vocabulary; Premium ones show as locked. */
export const dynamicParams = false;

export function generateStaticParams() {
  return freeSigns.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const sign = freeSigns.find((s) => s.id === id);
  return sign ? namedMetadata(params, sign.word, 'lesson.meta.description') : {};
}

export default async function LessonPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(toAppLocale(locale));
  const sign = freeSigns.find((s) => s.id === id);
  if (!sign) notFound();
  return <LessonView sign={sign} />;
}
