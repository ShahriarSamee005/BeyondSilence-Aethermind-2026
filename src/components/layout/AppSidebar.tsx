'use client';

import { Crown, PanelLeftClose, PanelLeftOpen, School } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { LogoMark } from '@/components/common/Logo';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Link, usePathname } from '@/i18n/navigation';
import { appPrimaryNav, appSecondaryNav, isActive, premiumNav, type NavItem } from '@/lib/nav';
import { cn } from '@/lib/utils';
import { useDemo } from '@/stores/demo';
import { useSettings } from '@/stores/settings';
import { useHydrated } from '@/stores/useHydrated';
import { useMediaQuery } from '@/stores/useMediaQuery';

/** Label text: shown in the full sidebar only. */
const label = 'hidden lg:inline lg:group-data-[collapsed=true]/sidebar:hidden';

function SidebarLink({ item, isRail }: { item: NavItem; isRail: boolean }) {
  const t = useTranslations();
  const pathname = usePathname();
  const Icon = item.icon!;
  const active = isActive(pathname, item.href);
  const text = t(`nav.${item.key}`);
  const link = (
    <Link
      href={item.href}
      aria-current={active ? 'page' : undefined}
      aria-label={isRail ? text : undefined}
      className={cn(
        'flex min-h-11 items-center gap-3 rounded-md px-3 font-semibold transition-colors duration-150',
        'justify-center lg:justify-start lg:group-data-[collapsed=true]/sidebar:justify-center',
        active
          ? 'bg-primary-soft font-bold text-primary-text'
          : 'text-muted-foreground hover:bg-surface-hover hover:text-foreground',
      )}
    >
      <Icon aria-hidden="true" className="size-6 shrink-0" strokeWidth={1.75} />
      <span className={cn('truncate', label)}>{text}</span>
    </Link>
  );
  if (!isRail) return link;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent side="right">{text}</TooltipContent>
    </Tooltip>
  );
}

/**
 * App sidebar (design.md §5.1, §9).
 * - < 768: hidden (the mobile tab bar takes over).
 * - 768–1023: 72 px icon rail with tooltips.
 * - ≥ 1024: full 256 px sidebar, collapsible to the rail; the choice is remembered.
 * Widths are pure CSS (no layout shift on load); only tooltips need JS.
 */
export function AppSidebar() {
  const t = useTranslations();
  const hydrated = useHydrated();
  const storedCollapsed = useSettings((s) => s.sidebarCollapsed);
  const setCollapsed = useSettings((s) => s.setSidebarCollapsed);
  const premiumUnlocked = useDemo((s) => s.premiumUnlocked);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const collapsed = hydrated && storedCollapsed;
  const isRail = !isDesktop || collapsed;

  return (
    <aside
      data-collapsed={collapsed}
      className="group/sidebar sticky top-0 hidden h-dvh w-[72px] shrink-0 flex-col border-r border-border bg-background-2 md:flex lg:w-64 lg:data-[collapsed=true]:w-[72px]"
    >
      <div className="flex h-16 shrink-0 items-center justify-center px-3 lg:justify-start lg:px-4 lg:group-data-[collapsed=true]/sidebar:justify-center lg:group-data-[collapsed=true]/sidebar:px-3">
        <Link
          href="/app"
          aria-label={t('common.appName')}
          className="inline-flex min-h-11 items-center gap-2.5 rounded-md"
        >
          <LogoMark />
          <span aria-hidden="true" className={cn('text-h3 font-extrabold tracking-tight', label)}>
            {t('common.appName')}
          </span>
        </Link>
      </div>

      <nav
        aria-label={t('nav.appNavLabel')}
        data-lenis-prevent
        className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-2"
      >
        <ul className="flex flex-col gap-1">
          {appPrimaryNav.map((item) => (
            <li key={item.key}>
              <SidebarLink item={item} isRail={isRail} />
            </li>
          ))}
        </ul>
        <hr className="my-3 border-border" />
        <ul className="flex flex-col gap-1">
          {appSecondaryNav.map((item) => (
            <li key={item.key}>
              <SidebarLink item={item} isRail={isRail} />
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-2 pt-4">
          {hydrated && premiumUnlocked ? (
            <span
              className={cn(
                'items-center gap-2 rounded-md bg-primary-soft px-3 py-2 text-small font-semibold text-primary-text',
                'hidden lg:flex lg:group-data-[collapsed=true]/sidebar:hidden',
              )}
            >
              <School aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.75} />
              {t('premium.sponsored')}
            </span>
          ) : (
            <>
              <div className="hidden flex-col gap-2 rounded-lg border border-border bg-surface p-4 lg:flex lg:group-data-[collapsed=true]/sidebar:hidden">
                <span className="inline-flex items-center gap-2 font-bold">
                  <Crown
                    aria-hidden="true"
                    className="size-5 text-primary-text"
                    strokeWidth={1.75}
                  />
                  {t('premium.title')}
                </span>
                <span className="text-small font-normal text-muted-foreground">
                  {t('premium.body')}
                </span>
                <Link
                  href={premiumNav.href}
                  className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-4 text-small font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  {t('premium.cta')}
                </Link>
              </div>
              <div className="lg:hidden lg:group-data-[collapsed=true]/sidebar:block">
                <SidebarLink item={premiumNav} isRail={isRail} />
              </div>
            </>
          )}

          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            aria-expanded={!collapsed}
            className="hidden min-h-11 items-center gap-3 rounded-md px-3 font-semibold text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground lg:flex lg:group-data-[collapsed=true]/sidebar:justify-center"
          >
            {collapsed ? (
              <PanelLeftOpen aria-hidden="true" className="size-6 shrink-0" strokeWidth={1.75} />
            ) : (
              <PanelLeftClose aria-hidden="true" className="size-6 shrink-0" strokeWidth={1.75} />
            )}
            <span className={label}>{t('nav.collapse')}</span>
            {collapsed && <span className="sr-only">{t('nav.expand')}</span>}
          </button>
        </div>
      </nav>
    </aside>
  );
}
