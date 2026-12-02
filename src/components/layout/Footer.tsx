import { getLocale, getTranslations } from 'next-intl/server';
import { Logo } from '@/components/common/Logo';
import { SdgBadge } from '@/components/common/SdgBadge';
import { Link } from '@/i18n/navigation';
import { formatNumber } from '@/lib/format';
import { appPrimaryNav, type NavItem } from '@/lib/nav';

const columns: { key: 'product' | 'organizations' | 'company'; items: NavItem[] }[] = [
  {
    key: 'product',
    items: [
      { key: 'howItWorks', href: '/#how-it-works' },
      ...appPrimaryNav.slice(1, 4),
      { key: 'pricing', href: '/pricing' },
    ],
  },
  {
    key: 'organizations',
    items: [
      { key: 'institutions', href: '/institutions' },
      { key: 'impact', href: '/impact' },
    ],
  },
  { key: 'company', items: [{ key: 'about', href: '/about' }] },
];

/** Marketing footer: logo, link columns, SDG badges, honesty note. */
export async function Footer() {
  const t = await getTranslations();
  const locale = await getLocale();
  const year = formatNumber(new Date().getFullYear(), locale, { useGrouping: false });

  return (
    <footer className="mt-24 border-t border-border bg-background-2">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="flex flex-col gap-4">
          <Logo name={t('common.appName')} />
          <p className="max-w-xs font-normal text-muted-foreground">{t('footer.tagline')}</p>
          <div className="flex flex-wrap gap-2">
            <SdgBadge goal={4} />
            <SdgBadge goal={10} />
          </div>
        </div>
        {columns.map((col) => (
          <nav key={col.key} aria-label={t(`footer.${col.key}`)} className="flex flex-col gap-2">
            <h2 className="text-body font-bold tracking-normal">{t(`footer.${col.key}`)}</h2>
            <ul className="flex flex-col">
              {col.items.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded-md font-normal text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-6 text-small text-muted-foreground md:flex-row md:justify-between">
          <p>{t('footer.copyright', { year })}</p>
          <p>{t('footer.honesty')}</p>
        </div>
      </div>
    </footer>
  );
}
