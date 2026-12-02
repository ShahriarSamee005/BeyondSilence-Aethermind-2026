'use client';

import { Globe, Moon, Play, Sun } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { Dialog as DialogPrimitive } from 'radix-ui';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { DialogOverlay } from '@/components/ui/dialog';
import { usePathname, useRouter } from '@/i18n/navigation';
import { LOCALE_STORAGE_KEY, type AppLocale } from '@/i18n/routing';
import { appPrimaryNav, appSecondaryNav, premiumNav, sitePages, type NavItem } from '@/lib/nav';
import { useSettings } from '@/stores/settings';

/**
 * Command palette (design.md §5.2). Skeleton for P1: every page in R1 order, plus quick
 * actions. Lesson and sign search arrives with the content in P3.
 */
export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const setStoredTheme = useSettings((s) => s.setTheme);

  function run(fn: () => void) {
    onOpenChange(false);
    fn();
  }

  function go(href: string) {
    run(() => router.push(href));
  }

  function switchLanguage() {
    const next: AppLocale = locale === 'en' ? 'bn' : 'en';
    run(() => {
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // Storage blocked: the switch still works.
      }
      router.replace(pathname, { locale: next });
    });
  }

  function toggleTheme() {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    run(() => {
      setTheme(next);
      setStoredTheme(next);
    });
  }

  const pageItem = (item: NavItem) => {
    const Icon = item.icon;
    const label = t(`nav.${item.key}`);
    return (
      <CommandItem key={item.key} value={`${item.key} ${label}`} onSelect={() => go(item.href)}>
        {Icon && <Icon aria-hidden="true" strokeWidth={1.75} />}
        {label}
      </CommandItem>
    );
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogOverlay />
        <DialogPrimitive.Content
          data-lenis-prevent
          className="fixed top-[12dvh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-surface shadow-card data-[state=closed]:animate-rise-out data-[state=open]:animate-rise-in"
        >
          <DialogPrimitive.Title className="sr-only">{t('command.title')}</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            {t('command.description')}
          </DialogPrimitive.Description>
          <Command loop>
            <CommandInput
              placeholder={t('command.placeholder')}
              aria-label={t('command.placeholder')}
            />
            <CommandList>
              <CommandEmpty>{t('command.empty')}</CommandEmpty>
              <CommandGroup heading={t('command.app')}>
                {[...appPrimaryNav, ...appSecondaryNav, premiumNav].map(pageItem)}
              </CommandGroup>
              <CommandGroup heading={t('command.actions')}>
                <CommandItem
                  value={`continue ${t('command.continueLesson')}`}
                  onSelect={() => go('/app/learn')}
                >
                  <Play aria-hidden="true" strokeWidth={1.75} />
                  {t('command.continueLesson')}
                </CommandItem>
                <CommandItem
                  value={`practice ${t('command.startPractice')}`}
                  onSelect={() => go('/app/practice')}
                >
                  <Play aria-hidden="true" strokeWidth={1.75} />
                  {t('command.startPractice')}
                </CommandItem>
                <CommandItem
                  value={`language ${t('command.switchLanguage')}`}
                  onSelect={switchLanguage}
                >
                  <Globe aria-hidden="true" strokeWidth={1.75} />
                  {t('command.switchLanguage')}
                </CommandItem>
                <CommandItem
                  value={`theme dark ${t('command.toggleTheme')}`}
                  onSelect={toggleTheme}
                >
                  {resolvedTheme === 'dark' ? (
                    <Sun aria-hidden="true" strokeWidth={1.75} />
                  ) : (
                    <Moon aria-hidden="true" strokeWidth={1.75} />
                  )}
                  {t('command.toggleTheme')}
                </CommandItem>
              </CommandGroup>
              <CommandGroup heading={t('command.site')}>{sitePages.map(pageItem)}</CommandGroup>
            </CommandList>
          </Command>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
