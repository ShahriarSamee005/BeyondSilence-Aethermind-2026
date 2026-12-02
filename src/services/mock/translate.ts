import { freeSigns as signs } from '@/data/signs';
import type { RecognitionResult, TranslateService } from '@/services/types';
import { delay } from './delay';

// Deterministic confidences between 0.84 and 0.96 (techspec §6.1).
const CONFIDENCES = [0.92, 0.88, 0.95, 0.84, 0.9, 0.96];

let cursor = 0;

/**
 * Round 1: cycles through the free lesson vocabulary (every result links to a practice
 * page). Always simulated.
 */
export const mockTranslateService: TranslateService = {
  async recognize(): Promise<RecognitionResult> {
    await delay(900);
    if (signs.length === 0) {
      throw new Error('No demo vocabulary available');
    }
    const index = cursor % signs.length;
    const sign = signs[index];
    const confidence = CONFIDENCES[cursor % CONFIDENCES.length];
    const alternative = signs[(index + 1) % signs.length];
    cursor += 1;

    return {
      signId: sign.id,
      label: sign.word,
      confidence,
      alternatives:
        alternative.id === sign.id
          ? []
          : [{ signId: alternative.id, confidence: Math.round((1 - confidence) * 100) / 100 }],
      simulated: true,
    };
  },
};
