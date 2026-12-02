import type { ReactNode } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { AppShell } from '@/components/layout/AppShell';
import { toAppLocale } from '@/i18n/routing';

/**
 * Every /app page sits in the app shell (sidebar, top bar, mobile tab bar).
 * Layouts render in parallel with their parent, so this one sets the request locale
 * itself; otherwise server parts of the shell fall back to headers() (not static).
 */
export default async function AppLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale(toAppLocale((await params).locale));
  return <AppShell>{children}</AppShell>;
}
