'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemePreference = 'light' | 'dark' | 'system';
export type TextScale = 1 | 1.15 | 1.3;
export type VideoSpeed = 0.5 | 0.75 | 1;

export interface SettingsState {
  /** Mirrors the next-themes choice (next-themes applies the class). */
  theme: ThemePreference;
  textScale: TextScale;
  reduceMotion: boolean;
  highContrast: boolean;
  leftHanded: boolean;
  videoSpeed: VideoSpeed;
  /** Desktop sidebar shown as the 72 px icon rail. */
  sidebarCollapsed: boolean;
}

interface SettingsActions {
  setTheme: (theme: ThemePreference) => void;
  setTextScale: (textScale: TextScale) => void;
  setReduceMotion: (reduceMotion: boolean) => void;
  setHighContrast: (highContrast: boolean) => void;
  setLeftHanded: (leftHanded: boolean) => void;
  setVideoSpeed: (videoSpeed: VideoSpeed) => void;
  setSidebarCollapsed: (sidebarCollapsed: boolean) => void;
  reset: () => void;
}

export const defaultSettings: SettingsState = {
  theme: 'system',
  textScale: 1,
  reduceMotion: false,
  highContrast: false,
  leftHanded: false,
  videoSpeed: 1,
  sidebarCollapsed: false,
};

export const useSettings = create<SettingsState & SettingsActions>()(
  persist(
    (set) => ({
      ...defaultSettings,
      setTheme: (theme) => set({ theme }),
      setTextScale: (textScale) => set({ textScale }),
      setReduceMotion: (reduceMotion) => set({ reduceMotion }),
      setHighContrast: (highContrast) => set({ highContrast }),
      setLeftHanded: (leftHanded) => set({ leftHanded }),
      setVideoSpeed: (videoSpeed) => set({ videoSpeed }),
      setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
      reset: () => set(defaultSettings),
    }),
    {
      name: 'bs-settings',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Rehydrated after mount by <StoreHydration /> → no hydration mismatch.
      skipHydration: true,
    },
  ),
);
