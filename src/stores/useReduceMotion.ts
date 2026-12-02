'use client';

import { useSyncExternalStore } from 'react';
import { useSettings } from './settings';
import { useHydrated } from './useHydrated';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
}

/** OS `prefers-reduced-motion` (false on the server and during hydration). */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

/**
 * `true` when motion should be reduced: the OS setting OR the in-app switch.
 * The in-app setting only applies after hydration (it lives in localStorage).
 */
export function useReduceMotion(): boolean {
  const os = usePrefersReducedMotion();
  const hydrated = useHydrated();
  const setting = useSettings((s) => s.reduceMotion);
  return os || (hydrated && setting);
}
