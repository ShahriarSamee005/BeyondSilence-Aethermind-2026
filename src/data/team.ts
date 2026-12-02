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
export const team: TeamMember[] = [];
