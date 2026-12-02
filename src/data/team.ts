import type { LocalizedText } from '@/services/types';

export interface TeamMember {
  name: LocalizedText;
  role: LocalizedText;
  /** Optional photo under /public/images/team/ (log it in docs/ASSETS.md). */
  photo?: string;
}

/**
 * The real Beyond Silence team (design.md §6.1 #10). The landing Team section stays
 * hidden while this list is empty: we never show placeholder people.
 */
export const team: TeamMember[] = [
  {
    name: { en: 'Syed Munim Shahriar Samee', bn: 'সৈয়দ মুনিম শাহরিয়ার সামী' },
    role: { en: 'Team lead', bn: 'দলনেতা' },
  },
  {
    name: { en: 'Arif Hasan', bn: 'আরিফ হাসান' },
    role: {
      en: 'UI/UX designer and frontend developer',
      bn: 'ইউআই/ইউএক্স ডিজাইনার ও ফ্রন্টএন্ড ডেভেলপার',
    },
  },
  {
    name: { en: 'Rifat Ahmed', bn: 'রিফাত আহমেদ' },
    role: { en: 'Backend developer', bn: 'ব্যাকএন্ড ডেভেলপার' },
  },
  {
    name: { en: 'Jarif Ahmed', bn: 'জারিফ আহমেদ' },
    role: { en: 'Researcher and QA tester', bn: 'গবেষক ও কিউএ টেস্টার' },
  },
];
