'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { StagePhase } from './CameraStage';

const COUNT_FROM = 3;
const TICK_MS = 700;
const RECORD_MS = 1800;

/**
 * Drives one camera attempt: 3-2-1 countdown → recording → analyzing (while `analyze`
 * runs) → done. Timers are cleared on unmount.
 */
export function useAttemptFlow<T>(analyze: () => Promise<T>, onResult: (result: T) => void) {
  const [phase, setPhase] = useState<StagePhase>('idle');
  const [count, setCount] = useState(COUNT_FROM);
  const timers = useRef<number[]>([]);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    const list = timers.current;
    return () => {
      alive.current = false;
      list.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const start = useCallback(() => {
    const later = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms));
    };
    setPhase('countdown');
    setCount(COUNT_FROM);
    for (let i = 1; i < COUNT_FROM; i++) later(() => setCount(COUNT_FROM - i), TICK_MS * i);
    later(() => setPhase('recording'), TICK_MS * COUNT_FROM);
    later(
      () => {
        setPhase('analyzing');
        void analyze().then((result) => {
          if (!alive.current) return;
          onResult(result);
          setPhase('done');
        });
      },
      TICK_MS * COUNT_FROM + RECORD_MS,
    );
  }, [analyze, onResult]);

  const busy = phase === 'countdown' || phase === 'recording' || phase === 'analyzing';
  return { phase, count, start, busy };
}
