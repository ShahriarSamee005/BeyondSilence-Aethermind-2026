import { setRequestLocale } from 'next-intl/server';
import { TeacherView } from '@/features/teacher/TeacherView';
import { toAppLocale } from '@/i18n/routing';
import { appMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => appMetadata(params, 'teacher');

export default async function Page({ params }: Props) {
  setRequestLocale(toAppLocale((await params).locale));
  return <TeacherView />;
}
