'use client';

import { useEffect } from 'react';
import { useSettings } from '@/stores/settings';
import { useHydrated } from '@/stores/useHydrated';

/**
 * Applies accessibility settings to <html> (client only, after hydration):
 * - `textScale`    → `--text-scale`
 * - `highContrast` → `.hc` class
 * - reduce motion  → `data-reduce-motion` (CSS kills keyframe animations + smooth scroll)
 */
export function SettingsEffects({ reduce }: { reduce: boolean }) {
  const hydrated = useHydrated();
  const textScale = useSettings((s) => s.textScale);
  const highContrast = useSettings((s) => s.highContrast);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.style.setProperty('--text-scale', String(textScale));
    root.classList.toggle('hc', highContrast);
  }, [hydrated, textScale, highContrast]);

  useEffect(() => {
    document.documentElement.dataset.reduceMotion = String(reduce);
  }, [reduce]);

  return null;
}
