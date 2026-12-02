'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * `false` during the server render and the hydration pass, `true` after mount.
 * Gate anything that reads persisted (localStorage) values behind it so the
 * server HTML and the first client render always match.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
