import type { Metadata } from 'next';
import Link from 'next/link';
import { BrandMark } from '@/components/common/BrandMark';
import { RootRedirect } from '@/components/common/RootRedirect';
import { fontVariables } from '@/lib/fonts';
import { THEME_INIT_SCRIPT } from '@/lib/theme-script';
import bn from '../../messages/bn.json';
import en from '../../messages/en.json';

// `/` lives outside [locale], so it has no next-intl provider. It reads both
// message files directly and shows the loader in English and Bangla.
export const metadata: Metadata = {
  title: en.common.appName,
  description: en.landing.meta.description,
};

export default function RootPage() {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <main className="grid min-h-dvh place-items-center p-6">
          <div role="status" className="flex flex-col items-center gap-4 text-center">
            <BrandMark />
            <p className="text-h2 font-extrabold">{en.common.appName}</p>
            <p className="text-muted-foreground">{en.common.redirecting}</p>
            <p lang="bn" className="text-muted-foreground">
              {bn.common.redirecting}
            </p>
            <noscript>
              <span className="flex gap-4">
                <Link
                  href="/en/"
                  className="font-semibold text-primary-text underline underline-offset-4"
                >
                  {en.common.continueInLocale}
                </Link>
                <Link
                  href="/bn/"
                  lang="bn"
                  className="font-semibold text-primary-text underline underline-offset-4"
                >
                  {bn.common.continueInLocale}
                </Link>
              </span>
            </noscript>
          </div>
        </main>
        <RootRedirect />
      </body>
    </html>
  );
}
