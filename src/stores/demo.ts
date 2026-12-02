'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { config } from '@/lib/config';
import { useProgress } from './progress';
import { useSettings } from './settings';

export type DemoRole = 'learner' | 'teacher';

interface DemoState {
  viewAs: DemoRole;
  premiumUnlocked: boolean;
}

interface DemoActions {
  setViewAs: (viewAs: DemoRole) => void;
  /** Unlocks Premium when the code matches `config.demoSchoolCode`. Returns success. */
  redeemSchoolCode: (code: string) => boolean;
  reset: () => void;
}

const defaultDemo: DemoState = { viewAs: 'learner', premiumUnlocked: false };

export const useDemo = create<DemoState & DemoActions>()(
  persist(
    (set) => ({
      ...defaultDemo,
      setViewAs: (viewAs) => set({ viewAs }),
      redeemSchoolCode: (code) => {
        const ok = code.trim().toUpperCase() === config.demoSchoolCode;
        if (ok) set({ premiumUnlocked: true });
        return ok;
      },
      reset: () => set(defaultDemo),
    }),
    {
      name: 'bs-demo',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);

/** Settings → "Reset demo": every store goes back to the seeded state. */
export function resetDemo() {
  useSettings.getState().reset();
  useProgress.getState().reset();
  useDemo.getState().reset();
}

/** Read persisted state from localStorage. Called once after mount. */
export async function rehydrateStores() {
  await Promise.all([
    useSettings.persist.rehydrate(),
    useProgress.persist.rehydrate(),
    useDemo.persist.rehydrate(),
  ]);
}
