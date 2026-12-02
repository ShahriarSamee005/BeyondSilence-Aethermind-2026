'use client';

import { Ellipsis } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { isActive, mobileTabNav, moreSheetNav } from '@/lib/nav';
import { cn } from '@/lib/utils';
import { MoreSheet } from './MoreSheet';

const tabClass =
  'flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-md px-0 text-small leading-tight font-semibold transition-colors';

/** Mobile (< 768) bottom tabs: Home · Learn · Practice · Translate · More (design.md §5.1). */
export function MobileTabBar() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreActive = moreSheetNav.some((item) => isActive(pathname, item.href));

  return (
    <>
      <nav
        aria-label={t('appNavLabel')}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background-2/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <ul className="grid grid-cols-5 px-0.5 py-1">
          {mobileTabNav.map((item) => {
            const Icon = item.icon!;
            const active = isActive(pathname, item.href);
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(tabClass, active ? 'text-primary-text' : 'text-muted-foreground')}
                >
                  <span
                    className={cn(
                      'inline-grid h-7 w-12 place-items-center rounded-full transition-colors',
                      active && 'bg-primary-soft',
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="max-w-full truncate">{t(item.key)}</span>
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setMoreOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={moreOpen}
              className={cn(
                tabClass,
                'w-full',
                moreActive ? 'text-primary-text' : 'text-muted-foreground',
              )}
            >
              <span
                className={cn(
                  'inline-grid h-7 w-12 place-items-center rounded-full',
                  moreActive && 'bg-primary-soft',
                )}
              >
                <Ellipsis aria-hidden="true" className="size-5" strokeWidth={1.75} />
              </span>
              <span className="max-w-full truncate">{t('more')}</span>
            </button>
          </li>
        </ul>
      </nav>
      <MoreSheet open={moreOpen} onOpenChange={setMoreOpen} />
    </>
  );
}
