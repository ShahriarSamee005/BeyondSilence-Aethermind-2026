import { ArrowLeft, Construction } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { toAppLocale } from '@/i18n/routing';
import type { NavKey } from '@/lib/nav';

type Params = Promise<{ locale: string }>;

/**
 * TEMPORARY placeholder for pages that later phases build (P2–P4), so every nav
 * link works while the shells are reviewed. Each one is replaced by its real page.
 */
export async function comingSoonMetadata(params: Params, page: NavKey): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale });
  return { title: `${t(`nav.${page}`)} | ${t('common.appName')}` };
}

export async function ComingSoon({
  params,
  page,
  area,
}: {
  params: Params;
  page: NavKey;
  area: 'app' | 'site';
}) {
  const locale = toAppLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations();
  const back =
    area === 'app'
      ? { href: '/app', label: t('nav.home') }
      : { href: '/', label: t('nav.landing') };

  return (
    <section
      className={
        area === 'app'
          ? 'flex flex-col items-start gap-5 py-10'
          : 'mx-auto flex max-w-[1200px] flex-col items-start gap-5 px-4 py-24'
      }
    >
      <span className="inline-grid size-14 place-items-center rounded-[27%] border-[1.5px] border-primary/50 bg-primary-soft text-primary-text">
        <Construction aria-hidden="true" className="size-7" strokeWidth={1.75} />
      </span>
      <h1 className="text-h1 font-extrabold">{t(`nav.${page}`)}</h1>
      <p className="max-w-xl text-body-lg font-normal text-muted-foreground">
        {t('comingSoon.body')}
      </p>
      <Button asChild variant="outline">
        <Link href={back.href}>
          <ArrowLeft aria-hidden="true" strokeWidth={1.75} />
          {back.label}
        </Link>
      </Button>
    </section>
  );
}
