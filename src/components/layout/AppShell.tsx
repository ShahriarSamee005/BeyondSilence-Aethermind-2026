import type { ReactNode } from 'react';
import { CommandMenu } from '@/components/common/CommandMenu';
import { SkipLink } from '@/components/common/SkipLink';
import { PageTransition } from '@/components/motion/PageTransition';
import { AppSidebar } from './AppSidebar';
import { AppTopbar } from './AppTopbar';
import { MobileTabBar } from './MobileTabBar';

/**
 * App layout: sidebar (≥ 768) + top bar + content; bottom tab bar (< 768).
 * Pages render their content only; <main id="main"> lives here.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh">
      <SkipLink />
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopbar />
        <main
          id="main"
          tabIndex={-1}
          className="flex-1 px-4 pt-6 pb-28 outline-none md:px-8 md:pb-12"
        >
          <div className="mx-auto w-full max-w-[1320px]">
            <PageTransition>{children}</PageTransition>
          </div>
        </main>
      </div>
      <MobileTabBar />
      <CommandMenu />
    </div>
  );
}
