import type { ReactNode } from 'react';
import '@/styles/globals.css';

// next-intl pattern: the root layout only passes children through.
// <html>/<body> are rendered by src/app/[locale]/layout.tsx (and by the
// root redirect page / not-found page, which live outside [locale]).
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
