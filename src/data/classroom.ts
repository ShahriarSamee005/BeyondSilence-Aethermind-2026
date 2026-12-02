import type { Classroom } from '@/services/types';

/**
 * Demo classroom for the Teacher view (design.md §6.14). Fictional demo data.
 * Five learners for now (landing teaser); the full class (28 learners) comes in P4.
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
    {
      id: 's-02',
      name: 'Rafiq Hasan',
      progressPct: 48,
      avgAccuracy: 72,
      lastActive: '2026-12-01T11:05:00+06:00',
      status: 'on-track',
    },
    {
      id: 's-03',
      name: 'Tania Akter',
      progressPct: 22,
      avgAccuracy: 58,
      lastActive: '2026-11-29T15:20:00+06:00',
      status: 'needs-help',
    },
    {
      id: 's-04',
      name: 'Mahin Chowdhury',
      progressPct: 71,
      avgAccuracy: 86,
      lastActive: '2026-12-02T09:30:00+06:00',
      status: 'on-track',
    },
    {
      id: 's-05',
      name: 'Sadia Islam',
      progressPct: 9,
      avgAccuracy: 61,
      lastActive: '2026-11-20T17:45:00+06:00',
      status: 'inactive',
    },
  ],
  accuracyTrend: [
    { week: 'W1', avg: 58 },
    { week: 'W2', avg: 66 },
    { week: 'W3', avg: 73 },
  ],
};
