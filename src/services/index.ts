import { config } from '@/lib/config';
import { mockInstitutionService } from './mock/institution';
import { mockLessonService } from './mock/lessons';
import { mockPracticeService } from './mock/practice';
import { mockTranslateService } from './mock/translate';
import type {
  InstitutionService,
  LessonService,
  PracticeService,
  TranslateService,
} from './types';

export interface Services {
  lessons: LessonService;
  practice: PracticeService;
  translate: TranslateService;
  institution: InstitutionService;
}

const mockServices: Services = {
  lessons: mockLessonService,
  practice: mockPracticeService,
  translate: mockTranslateService,
  institution: mockInstitutionService,
};

/**
 * Picks the implementation from `NEXT_PUBLIC_DATA_SOURCE`.
 * Round 1 ships `mock` only; Round 3 adds an `api` implementation with the same types.
 */
function selectServices(source: string): Services {
  switch (source) {
    case 'mock':
    default:
      return mockServices;
  }
}

export const services = selectServices(config.dataSource);
export const { lessons, practice, translate, institution } = services;
export type * from './types';
