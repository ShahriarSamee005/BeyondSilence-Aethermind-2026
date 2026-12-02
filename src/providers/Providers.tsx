'use client';

import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { useReduceMotion } from '@/stores/useReduceMotion';
import { MotionProvider } from './MotionProvider';
import { SettingsEffects } from './SettingsEffects';
import { SmoothScroll } from './SmoothScroll';
import { StoreHydration } from './StoreHydration';

/**
 * next-themes renders its anti-flash <script> inside a client component. In the
 * server HTML it must stay executable (it sets the theme class before paint). On
 * client renders (locale switch, `/` → `/en/`) React never runs it anyway and, in
 * dev, logs "Encountered a script tag…". Marking it as a data block on the client
 * skips that warning; next-themes sets `suppressHydrationWarning` on the element,
 * so the differing `type` attribute is not a hydration mismatch.
 */
const themeScriptProps = {
  type: typeof window === 'undefined' ? 'text/javascript' : 'application/json',
};

/**
 * next-themes → MotionProvider → TooltipProvider → SmoothScroll (Lenis) → children + sonner <Toaster />.
 * `reduce` = OS prefers-reduced-motion OR settings.reduceMotion (after hydration).
 * When `reduce` is true, Lenis is not mounted at all (native scroll).
 */
export function Providers({ children }: { children: ReactNode }) {
  const reduce = useReduceMotion();

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={themeScriptProps}
    >
      <StoreHydration />
      <SettingsEffects reduce={reduce} />
      <MotionProvider reduce={reduce}>
        <TooltipProvider>
          <SmoothScroll enabled={!reduce}>
            {children}
            <Toaster position="bottom-center" />
          </SmoothScroll>
        </TooltipProvider>
      </MotionProvider>
    </ThemeProvider>
  );
}
