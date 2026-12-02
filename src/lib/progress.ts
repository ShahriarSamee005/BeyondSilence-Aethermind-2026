import { categories } from '@/data/categories';
import { freeSigns, signsInCategory } from '@/data/signs';
import type { Sign, SignProgress, SignStatus } from '@/services/types';

type SignMap = Record<string, SignProgress>;

export function statusOf(map: SignMap, id: string): SignStatus {
  return map[id]?.status ?? 'new';
}

/** Mastered / total among the free vocabulary. */
export function masteredCount(map: SignMap, list: Sign[] = freeSigns) {
  return list.filter((s) => statusOf(map, s.id) === 'mastered').length;
}

/** Average best score over the signs practiced at least once (0 when none). */
export function averageAccuracy(map: SignMap) {
  const scores = Object.values(map)
    .filter((p) => p.attempts > 0)
    .map((p) => p.bestScore);
  if (scores.length === 0) return 0;
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

/**
 * The lesson to continue: the first free sign (in lesson order) that is still being
 * learned, else the first new one, else the first sign.
 */
export function continueSign(map: SignMap): Sign {
  return (
    freeSigns.find((s) => statusOf(map, s.id) === 'learning') ??
    freeSigns.find((s) => statusOf(map, s.id) === 'new') ??
    freeSigns[0]
  );
}

/** Signs to practice today: learning ones (weakest first), then new ones. */
export function practiceQueue(map: SignMap, limit = 3): Sign[] {
  const learning = freeSigns
    .filter((s) => statusOf(map, s.id) === 'learning')
    .sort((a, b) => (map[a.id]?.bestScore ?? 0) - (map[b.id]?.bestScore ?? 0));
  const fresh = freeSigns.filter((s) => statusOf(map, s.id) === 'new');
  return [...learning, ...fresh].slice(0, limit);
}

/** Per-category mastery for the library and the progress page. */
export function categoryStats(map: SignMap) {
  return categories.map((category) => {
    const list = signsInCategory(category.id);
    const mastered = masteredCount(map, list);
    return {
      category,
      total: list.length,
      mastered,
      pct: list.length ? Math.round((mastered / list.length) * 100) : 0,
    };
  });
}
