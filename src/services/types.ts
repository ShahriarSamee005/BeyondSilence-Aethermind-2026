// src/services/types.ts
// Shared data contracts — copied exactly from techspec.md §6 / §6.1.
// If a type needs to change, update techspec.md §6 in the same commit (plan.md §8.4).

export type Locale = 'en' | 'bn';
export type LocalizedText = Record<Locale, string>;
export type Tier = 'free' | 'premium';

export interface VideoSource { mp4: string; webm?: string; poster: string }

export interface Category {
  id: string;                       // 'daily-use'
  name: LocalizedText;
  icon: string;                     // lucide icon name
  tier: Tier;
  status: 'available' | 'coming-soon';
  signIds: string[];
}

export interface SignStep { text: LocalizedText; cueStartSec: number }

export interface Sign {
  id: string;                       // 'thank-you'  (matches media file name)
  categoryId: string;
  word: LocalizedText;
  media: { front: VideoSource; side?: VideoSource };
  steps: SignStep[];
  commonMistake: LocalizedText;
  memoryTip: LocalizedText;
  difficulty: 1 | 2 | 3;
  tier: Tier;
}

export type FeedbackPart = 'handshape' | 'movement' | 'location' | 'orientation' | 'face';
export interface FeedbackItem { kind: 'good' | 'fix'; part: FeedbackPart; text: LocalizedText }

export interface PracticeResult {
  signId: string;
  score: number;                    // 0–100
  passed: boolean;                  // score >= PASS_THRESHOLD (80)
  feedback: FeedbackItem[];
  simulated: boolean;               // always true in Round 1
}

export interface RecognitionResult {
  signId: string;
  label: LocalizedText;
  confidence: number;               // 0–1
  alternatives: { signId: string; confidence: number }[];
  simulated: boolean;
}

export type SignStatus = 'new' | 'learning' | 'mastered';
export interface SignProgress {
  status: SignStatus; bestScore: number; attempts: number;
  lastPracticedAt?: string; nextReviewAt?: string;   // ISO dates (spaced repetition)
}

export interface Plan {
  id: 'free' | 'premium' | 'institution' | 'sponsor';
  name: LocalizedText;
  priceMonthlyBdt?: number | null;  // null = "Contact us"; placeholders until business.md
  priceYearlyBdt?: number | null;
  features: LocalizedText[];
  highlight?: boolean;
}

export interface Student {
  id: string; name: string; progressPct: number; avgAccuracy: number;
  lastActive: string; status: 'on-track' | 'needs-help' | 'inactive';
}
export interface Classroom {
  id: string; school: string; className: string;
  licensed: boolean; sponsoredSeats?: { count: number; sponsor: string };
  students: Student[]; accuracyTrend: { week: string; avg: number }[];
}

// §6.1 Service interfaces
export interface LessonService {
  listCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | null>;
  getSign(id: string): Promise<Sign | null>;
  listSigns(categoryId?: string): Promise<Sign[]>;
}
export interface PracticeService {
  // Round 1: scripted. Round 3: frames → backend model.
  evaluate(signId: string, attemptNumber: number): Promise<PracticeResult>;
}
export interface TranslateService {
  recognize(): Promise<RecognitionResult>;   // Round 1: cycles demo vocabulary
}
export interface InstitutionService { getClassroom(id: string): Promise<Classroom> }
