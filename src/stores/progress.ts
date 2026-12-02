'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { seedProgress, type LearnerRole, type ProgressData } from '@/data/seed';
import type { PracticeResult, SignProgress } from '@/services/types';

export type { LearnerRole, ProgressData };

interface ProgressActions {
  /**
   * Store a practice attempt (best score, attempts, mastered at ≥ pass threshold).
   * Each attempt also counts as one minute toward today's goal.
   */
  recordAttempt: (result: PracticeResult) => void;
  setRole: (role: LearnerRole) => void;
  setDailyGoal: (minutes: number) => void;
  completeOnboarding: () => void;
  reset: () => void;
}

export type ProgressState = ProgressData & ProgressActions;

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...seedProgress(),
      recordAttempt: (result) =>
        set((state) => {
          const prev: SignProgress = state.signs[result.signId] ?? {
            status: 'new',
            bestScore: 0,
            attempts: 0,
          };
          const now = new Date().toISOString();
          const next: SignProgress = {
            ...prev,
            attempts: prev.attempts + 1,
            bestScore: Math.max(prev.bestScore, result.score),
            status: result.passed || prev.status === 'mastered' ? 'mastered' : 'learning',
            lastPracticedAt: now,
          };
          return {
            signs: { ...state.signs, [result.signId]: next },
            minutesToday: state.minutesToday + 1,
          };
        }),
      setRole: (role) => set({ role }),
      setDailyGoal: (dailyGoalMin) => set({ dailyGoalMin }),
      completeOnboarding: () => set({ onboarded: true }),
      reset: () => set(seedProgress()),
    }),
    {
      name: 'bs-progress',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);
