'use client';

import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { useReduceMotion } from '@/stores/useReduceMotion';
import { MotionProvider } from './MotionProvider';
import { SettingsEffects } from './SettingsEffects';
import { SmoothScroll } from './SmoothScroll';
import { StoreHydration } from './StoreHydration';

/**
 * next-themes → MotionProvider → SmoothScroll (Lenis) → children + sonner <Toaster />.
 * `reduce` = OS prefers-reduced-motion OR settings.reduceMotion (after hydration).
 * When `reduce` is true, Lenis is not mounted at all (native scroll).
 */
export function Providers({ children }: { children: ReactNode }) {
  const reduce = useReduceMotion();

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <StoreHydration />
      <SettingsEffects reduce={reduce} />
      <MotionProvider reduce={reduce}>
        <SmoothScroll enabled={!reduce}>
          {children}
          <Toaster position="bottom-center" />
        </SmoothScroll>
      </MotionProvider>
    </ThemeProvider>
  );
}
