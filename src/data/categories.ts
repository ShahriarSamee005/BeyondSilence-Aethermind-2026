import type { Category } from '@/services/types';

/**
 * Lesson categories for the Round 1 mockup (design.md §8: Daily Use, Family, Food).
 * Food is a Premium category, so the library can show the lock.
 * `icon` is a key of `categoryIcons` in `lib/icons.ts`.
 */
export const categories: Category[] = [
  {
    id: 'daily-use',
    name: { en: 'Daily Use', bn: 'দৈনন্দিন' },
    icon: 'Sun',
    tier: 'free',
    status: 'available',
    signIds: ['hello', 'thank-you', 'sorry', 'please', 'yes', 'no'],
  },
  {
    id: 'family',
    name: { en: 'Family', bn: 'পরিবার' },
    icon: 'Users',
    tier: 'free',
    status: 'available',
    signIds: ['mother', 'father', 'brother', 'sister'],
  },
  {
    id: 'food',
    name: { en: 'Food', bn: 'খাবার' },
    icon: 'Utensils',
    tier: 'premium',
    status: 'available',
    signIds: ['water', 'rice'],
  },
];
