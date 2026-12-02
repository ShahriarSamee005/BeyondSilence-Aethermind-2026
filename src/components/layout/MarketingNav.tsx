'use client';

import { ArrowRight, Menu } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { iconControlClass } from '@/components/common/control-styles';
import { LanguageToggle } from '@/components/common/LanguageToggle';
import { Logo } from '@/components/common/Logo';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Link, usePathname } from '@/i18n/navigation';
import { isActive, marketingNav } from '@/lib/nav';
import { cn } from '@/lib/utils';

/** Scroll distance (px) after which the bar shrinks and gets its blurred background. */
const SHRINK_AT = 80;

/**
 * Marketing top bar (design.md §5.1): sticky, shrinks after 80 px of scroll.
 * < 1024: hamburger → full-screen sheet with large links.
 */
export function MarketingNav() {
  const t = useTranslations();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SHRINK_AT);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="sticky top-0 z-40 border-b border-transparent transition-[background-color,border-color] duration-250 data-[scrolled=true]:border-border data-[scrolled=true]:bg-background-2/85 data-[scrolled=true]:backdrop-blur"
    >
      <div
        className={cn(
          'mx-auto flex max-w-[1200px] items-center gap-4 px-4 transition-[height] duration-250 ease-out',
          scrolled ? 'h-16' : 'h-20',
        )}
      >
        <Link
          href="/"
          aria-label={t('nav.landing')}
          className="inline-flex min-h-11 items-center rounded-md"
        >
          <Logo name={t('common.appName')} />
        </Link>

        <nav aria-label={t('nav.siteNavLabel')} className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {marketingNav.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                  className="inline-flex min-h-11 items-center rounded-md px-3 font-semibold text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground aria-[current=page]:text-primary-text"
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <LanguageToggle compact />
          <ThemeToggle compact />
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/app/onboarding">
              {t('nav.startFree')}
              <ArrowRight aria-hidden="true" strokeWidth={1.75} />
            </Link>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={t('nav.openMenu')}
                className={cn(iconControlClass, 'lg:hidden')}
              >
                <Menu aria-hidden="true" className="size-6" strokeWidth={1.75} />
              </button>
            </SheetTrigger>
            <SheetContent side="full" className="gap-8 pt-6">
              <SheetTitle className="sr-only">{t('nav.menu')}</SheetTitle>
              <SheetDescription className="sr-only">{t('nav.menuDescription')}</SheetDescription>
              <Logo name={t('common.appName')} />
              <nav aria-label={t('nav.siteNavLabel')}>
                <ul className="flex flex-col gap-1">
                  {marketingNav.map((item) => (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex min-h-14 items-center rounded-md px-2 text-h2 font-bold transition-colors hover:bg-surface-hover"
                      >
                        {t(`nav.${item.key}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <Button asChild size="lg" className="mt-auto w-full">
                <Link href="/app/onboarding" onClick={() => setMenuOpen(false)}>
                  {t('nav.startFree')}
                  <ArrowRight aria-hidden="true" strokeWidth={1.75} />
                </Link>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
