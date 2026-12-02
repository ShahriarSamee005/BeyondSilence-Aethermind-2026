import type { ReactNode } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { SkipLink } from '@/components/common/SkipLink';
import { Footer } from '@/components/layout/Footer';
import { MarketingNav } from '@/components/layout/MarketingNav';
import { toAppLocale } from '@/i18n/routing';

/**
 * Public pages: sticky marketing nav + footer. Pages render their content only.
 * Sets the request locale itself (layouts render in parallel with their parent).
 */
export default async function MarketingLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale(toAppLocale((await params).locale));
  return (
    <>
      <SkipLink />
      <MarketingNav />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}
