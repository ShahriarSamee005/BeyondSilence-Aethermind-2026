import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { categories } from '@/data/categories';
import { CategoryView } from '@/features/learn/CategoryView';
import { toAppLocale } from '@/i18n/routing';
import { namedMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string; category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: Props) {
  const { category } = await params;
  const found = categories.find((c) => c.id === category);
  return found ? namedMetadata(params, found.name, 'learn.meta.categoryDescription') : {};
}

export default async function CategoryPage({ params }: Props) {
  const { locale, category } = await params;
  setRequestLocale(toAppLocale(locale));
  const found = categories.find((c) => c.id === category);
  if (!found) notFound();
  return <CategoryView category={found} />;
}
