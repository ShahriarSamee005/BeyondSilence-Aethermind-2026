'use client';

import { create } from 'zustand';

/** Transient UI state shared across the shell (not persisted). */
interface UiState {
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
}

export const useUi = create<UiState>()((set) => ({
  commandOpen: false,
  setCommandOpen: (commandOpen) => set({ commandOpen }),
}));
