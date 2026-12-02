'use client';

import { useEffect } from 'react';
import { rehydrateStores } from '@/stores/demo';

/**
 * Persisted stores use `skipHydration`, so the first client render uses the same
 * seed/default values as the server HTML. Saved values are read here, after mount.
 */
export function StoreHydration() {
  useEffect(() => {
    void rehydrateStores();
  }, []);
  return null;
}
