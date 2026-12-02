import type { Sign, VideoSource } from '@/services/types';

/** Media paths follow the recording spec: /media/signs/sign-<id>.mp4|.webm|.jpg */
function signMedia(id: string): VideoSource {
  return {
    mp4: `/media/signs/sign-${id}.mp4`,
    webm: `/media/signs/sign-${id}.webm`,
    poster: `/media/signs/sign-${id}.jpg`,
  };
}

const EMPTY = { en: '', bn: '' };

/**
 * Signs. Minimal placeholders for P0 — the full set (12–18 signs) comes in P3.
 * Steps, common mistakes and memory tips are written by our signers
 * (design.md §6.9: no made-up instructions), so they stay empty until then.
 */
export const signs: Sign[] = [
  {
    id: 'hello',
    categoryId: 'daily-use',
    word: { en: 'Hello', bn: 'হ্যালো' },
    media: { front: signMedia('hello') },
    steps: [],
    commonMistake: EMPTY,
    memoryTip: EMPTY,
    difficulty: 1,
    tier: 'free',
  },
  {
    id: 'thank-you',
    categoryId: 'daily-use',
    word: { en: 'Thank you', bn: 'ধন্যবাদ' },
    media: { front: signMedia('thank-you') },
    steps: [],
    commonMistake: EMPTY,
    memoryTip: EMPTY,
    difficulty: 1,
    tier: 'free',
  },
  {
    id: 'mother',
    categoryId: 'family',
    word: { en: 'Mother', bn: 'মা' },
    media: { front: signMedia('mother') },
    steps: [],
    commonMistake: EMPTY,
    memoryTip: EMPTY,
    difficulty: 1,
    tier: 'free',
  },
];
