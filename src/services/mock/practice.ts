import { config } from '@/lib/config';
import type { FeedbackItem, PracticeResult, PracticeService } from '@/services/types';
import { delay } from './delay';

/** Fake "analyzing" time shown with a skeleton (techspec §6.1). */
export const PRACTICE_ANALYZE_MS = 1200;

const GOOD_HANDSHAPE: FeedbackItem = {
  kind: 'good',
  part: 'handshape',
  text: { en: 'Your hand shape looks good.', bn: 'হাতের আকৃতি ঠিক আছে।' },
};
const FIX_ORIENTATION: FeedbackItem = {
  kind: 'fix',
  part: 'orientation',
  text: {
    en: 'Almost there! Turn your palm a little more outward.',
    bn: 'প্রায় হয়ে গেছে! হাতের তালু আরেকটু বাইরের দিকে ঘোরান।',
  },
};
const FIX_MOVEMENT: FeedbackItem = {
  kind: 'fix',
  part: 'movement',
  text: {
    en: 'Move a little slower so each step is clear.',
    bn: 'একটু ধীরে করুন, যাতে প্রতিটি ধাপ পরিষ্কার হয়।',
  },
};
const GOOD_MOVEMENT: FeedbackItem = {
  kind: 'good',
  part: 'movement',
  text: { en: 'Nice, smooth movement.', bn: 'চমৎকার, মসৃণ নড়াচড়া।' },
};
const GOOD_LOCATION: FeedbackItem = {
  kind: 'good',
  part: 'location',
  text: { en: 'Great position in front of your body.', bn: 'শরীরের সামনে হাতের অবস্থান দারুণ।' },
};

/**
 * Scripted results (techspec §6.1): attempt 1 → 62 (2 fixes), attempt 2 → 75
 * (1 fix), attempt ≥ 3 → 88 (passed). Always `simulated: true` in Round 1.
 */
function scriptedResult(signId: string, attemptNumber: number): PracticeResult {
  const [score, feedback]: [number, FeedbackItem[]] =
    attemptNumber <= 1
      ? [62, [GOOD_HANDSHAPE, FIX_ORIENTATION, FIX_MOVEMENT]]
      : attemptNumber === 2
        ? [75, [GOOD_HANDSHAPE, GOOD_MOVEMENT, FIX_ORIENTATION]]
        : [88, [GOOD_HANDSHAPE, GOOD_MOVEMENT, GOOD_LOCATION]];

  return {
    signId,
    score,
    passed: score >= config.passThreshold,
    feedback,
    simulated: true,
  };
}

export const mockPracticeService: PracticeService = {
  async evaluate(signId, attemptNumber) {
    await delay(PRACTICE_ANALYZE_MS);
    return scriptedResult(signId, attemptNumber);
  },
};
