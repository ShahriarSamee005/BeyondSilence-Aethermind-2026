import type { Category } from '@/services/types';

/**
 * Lesson categories. Minimal placeholder for P0 — filled in P3 (plan.md).
 * MVP categories: Daily Use, Family, Food (design.md §8).
 */
export const categories: Category[] = [
  {
    id: 'daily-use',
    name: { en: 'Daily Use', bn: 'দৈনন্দিন' },
    icon: 'Sun',
    tier: 'free',
    status: 'available',
    signIds: ['hello', 'thank-you'],
  },
  {
    id: 'family',
    name: { en: 'Family', bn: 'পরিবার' },
    icon: 'Users',
    tier: 'free',
    status: 'available',
    signIds: ['mother'],
  },
  {
    id: 'food',
    name: { en: 'Food', bn: 'খাবার' },
    icon: 'Utensils',
    tier: 'premium',
    status: 'coming-soon',
    signIds: [],
  },
];
