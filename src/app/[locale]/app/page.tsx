import { setRequestLocale } from 'next-intl/server';
import { HomeDashboard } from '@/features/home/HomeDashboard';
import { toAppLocale } from '@/i18n/routing';
import { appMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => appMetadata(params, 'home');

export default async function HomePage({ params }: Props) {
  setRequestLocale(toAppLocale((await params).locale));
  return <HomeDashboard />;
}
