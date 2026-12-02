'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { isAppLocale, LOCALE_STORAGE_KEY, routing } from '@/i18n/routing';

/** Sends `/` to the saved locale (localStorage `bs-locale`) or to the default locale. */
export function RootRedirect() {
  const router = useRouter();

  useEffect(() => {
    let target: string = routing.defaultLocale;
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (isAppLocale(saved)) target = saved;
    } catch {
      // Storage blocked (private mode etc.): use the default locale.
    }
    router.replace(`/${target}/`);
  }, [router]);

  return null;
}
