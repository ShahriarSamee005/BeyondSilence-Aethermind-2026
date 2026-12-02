import { demoClassroom } from '@/data/classroom';
import type { InstitutionService } from '@/services/types';

export const mockInstitutionService: InstitutionService = {
  async getClassroom(id) {
    // Round 1 has one demo classroom; any id returns it.
    return { ...demoClassroom, id };
  },
};
