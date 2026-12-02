import type { LocalizedText, Sign, Tier, VideoSource } from '@/services/types';

/** Media paths follow the recording spec: /media/signs/sign-<id>.mp4|.webm|.jpg */
function signMedia(id: string): VideoSource {
  return {
    mp4: `/media/signs/sign-${id}.mp4`,
    webm: `/media/signs/sign-${id}.webm`,
    poster: `/media/signs/sign-${id}.jpg`,
  };
}

const EMPTY = { en: '', bn: '' };

function sign(
  id: string,
  categoryId: string,
  word: LocalizedText,
  difficulty: Sign['difficulty'] = 1,
  tier: Tier = 'free',
): Sign {
  return {
    id,
    categoryId,
    word,
    media: { front: signMedia(id) },
    // Steps, common mistakes and memory tips are written by our signers
    // (design.md §6.9: no made-up instructions), so they stay empty until then.
    steps: [],
    commonMistake: EMPTY,
    memoryTip: EMPTY,
    difficulty,
    tier,
  };
}

/**
 * The Round 1 lesson vocabulary (12 signs). Order inside a category is the lesson
 * order. Clips are listed in `lib/media.ts` once they are recorded.
 */
export const signs: Sign[] = [
  sign('hello', 'daily-use', { en: 'Hello', bn: 'হ্যালো' }),
  sign('thank-you', 'daily-use', { en: 'Thank you', bn: 'ধন্যবাদ' }),
  sign('sorry', 'daily-use', { en: 'Sorry', bn: 'দুঃখিত' }),
  sign('please', 'daily-use', { en: 'Please', bn: 'অনুগ্রহ করে' }, 2),
  sign('yes', 'daily-use', { en: 'Yes', bn: 'হ্যাঁ' }),
  sign('no', 'daily-use', { en: 'No', bn: 'না' }),
  sign('mother', 'family', { en: 'Mother', bn: 'মা' }),
  sign('father', 'family', { en: 'Father', bn: 'বাবা' }),
  sign('brother', 'family', { en: 'Brother', bn: 'ভাই' }, 2),
  sign('sister', 'family', { en: 'Sister', bn: 'বোন' }, 2),
  sign('water', 'food', { en: 'Water', bn: 'পানি' }, 1, 'premium'),
  sign('rice', 'food', { en: 'Rice', bn: 'ভাত' }, 1, 'premium'),
];

/** Signs a free learner can open (lesson + practice pages are built for these). */
export const freeSigns = signs.filter((s) => s.tier === 'free');

export function getSign(id: string) {
  return signs.find((s) => s.id === id);
}

/** Signs of a category, in lesson order. */
export function signsInCategory(categoryId: string) {
  return signs.filter((s) => s.categoryId === categoryId);
}

/** The lesson after `id` among free signs (wraps to the first), for "Next lesson". */
export function nextFreeSign(id: string) {
  const i = freeSigns.findIndex((s) => s.id === id);
  return freeSigns[(i + 1) % freeSigns.length];
}
