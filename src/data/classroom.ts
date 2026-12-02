import type { Classroom } from '@/services/types';

/**
 * Demo classroom for the Teacher view (design.md §6.14). Fictional demo data.
 * Minimal placeholder for P0 — the full class (28 learners) comes in P4.
 */
export const demoClassroom: Classroom = {
  id: 'demo-class-6b',
  school: 'Sylhet Inclusive School',
  className: 'Class 6-B',
  licensed: true,
  sponsoredSeats: { count: 10, sponsor: 'XYZ Foundation' },
  students: [
    {
      id: 's-01',
      name: 'Nusrat Jahan',
      progressPct: 64,
      avgAccuracy: 81,
      lastActive: '2026-12-01T16:40:00+06:00',
      status: 'on-track',
    },
  ],
  accuracyTrend: [
    { week: 'W1', avg: 58 },
    { week: 'W2', avg: 66 },
    { week: 'W3', avg: 73 },
  ],
};
