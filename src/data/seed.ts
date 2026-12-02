import type { SignProgress } from '@/services/types';

/** Who the learner is learning for (onboarding step 1, design.md §6.6). */
export type LearnerRole = 'family' | 'teacher' | 'coworker' | 'self' | 'deaf';

export interface ProgressData {
  signs: Record<string, SignProgress>;
  streakDays: number;
  minutesToday: number;
  dailyGoalMin: number;
  role: LearnerRole | null;
  onboarded: boolean;
  /** Earned certificate ids, e.g. 'level-1-everyday-signer'. */
  certificates: string[];
}

/**
 * Demo learner "Rina" (techspec §7): 7-day streak, 10-minute daily goal,
 * a few signs in progress. Fixed dates keep server and client renders identical.
 * Returns a fresh object every call so stores never share references.
 */
export function seedProgress(): ProgressData {
  return {
    signs: {
      hello: {
        status: 'mastered',
        bestScore: 92,
        attempts: 3,
        lastPracticedAt: '2026-11-30T18:20:00+06:00',
        nextReviewAt: '2026-12-04T18:00:00+06:00',
      },
      sorry: {
        status: 'mastered',
        bestScore: 86,
        attempts: 4,
        lastPracticedAt: '2026-11-29T18:40:00+06:00',
        nextReviewAt: '2026-12-05T18:00:00+06:00',
      },
      'thank-you': {
        status: 'learning',
        bestScore: 75,
        attempts: 2,
        lastPracticedAt: '2026-12-01T19:05:00+06:00',
        nextReviewAt: '2026-12-02T19:00:00+06:00',
      },
      mother: {
        status: 'learning',
        bestScore: 62,
        attempts: 1,
        lastPracticedAt: '2026-12-01T19:15:00+06:00',
        nextReviewAt: '2026-12-02T19:00:00+06:00',
      },
    },
    streakDays: 7,
    minutesToday: 7,
    dailyGoalMin: 10,
    role: 'family',
    onboarded: true,
    certificates: [],
  };
}

export const DEMO_LEARNER_NAME = 'Rina';
