import type { Metadata } from 'next';
import Link from 'next/link';
import { BrandMark } from '@/components/common/BrandMark';
import { fontVariables } from '@/lib/fonts';
import { THEME_INIT_SCRIPT } from '@/lib/theme-script';
import bn from '../../messages/bn.json';
import en from '../../messages/en.json';

// Global 404 (outside [locale]): shown in both languages.
export const metadata: Metadata = {
  title: `${en.common.notFound.metaTitle} · ${bn.common.notFound.metaTitle}`,
};

export default function NotFound() {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <main className="mx-auto grid min-h-dvh max-w-3xl content-center gap-10 p-6">
          <BrandMark />
          <section className="flex flex-col gap-3">
            <h1 className="text-h1">{en.common.notFound.title}</h1>
            <p className="text-ink-muted">{en.common.notFound.body}</p>
            <Link href="/en/" className="w-fit text-amber-text underline underline-offset-4">
              {en.common.notFound.home}
            </Link>
          </section>
          <section lang="bn" className="flex flex-col gap-3">
            <h2 className="text-h1">{bn.common.notFound.title}</h2>
            <p className="text-ink-muted">{bn.common.notFound.body}</p>
            <Link href="/bn/" className="w-fit text-amber-text underline underline-offset-4">
              {bn.common.notFound.home}
            </Link>
          </section>
        </main>
      </body>
    </html>
  );
}
