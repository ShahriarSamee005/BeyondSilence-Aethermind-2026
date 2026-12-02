'use client';

import { useTranslations } from 'next-intl';
import { Drawer } from 'vaul';
import { DemoRoleSwitch } from '@/components/common/DemoRoleSwitch';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { Link, usePathname } from '@/i18n/navigation';
import { isActive, moreSheetNav } from '@/lib/nav';
import { cn } from '@/lib/utils';

/**
 * Mobile "More" bottom sheet (vaul): Progress, Teacher, Settings, Premium, plus the
 * theme toggle and the Demo as switch that don't fit in the mobile top bar.
 */
export function MoreSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useTranslations();
  const pathname = usePathname();

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <Drawer.Content
          data-lenis-prevent
          className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] flex-col rounded-t-xl border-t border-border bg-background-2 pb-[max(1rem,env(safe-area-inset-bottom))] outline-none"
        >
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-border-strong"
          />
          <Drawer.Title className="px-6 pt-4 text-h3">{t('nav.more')}</Drawer.Title>
          <Drawer.Description className="sr-only">{t('nav.moreDescription')}</Drawer.Description>
          <nav aria-label={t('nav.more')} className="overflow-y-auto px-4 py-3">
            <ul className="flex flex-col gap-1">
              {moreSheetNav.map((item) => {
                const Icon = item.icon!;
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={() => onOpenChange(false)}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex min-h-12 items-center gap-3 rounded-md px-3 text-body-lg font-semibold',
                        active
                          ? 'bg-primary-soft font-bold text-primary-text'
                          : 'hover:bg-surface-hover',
                      )}
                    >
                      <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                      {t(`nav.${item.key}`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex flex-wrap items-center gap-3 border-t border-border px-6 pt-4">
            <ThemeToggle />
            <DemoRoleSwitch />
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
