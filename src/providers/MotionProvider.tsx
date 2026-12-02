'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

/** Motion respects the OS setting ('user'), or is forced off ('always') by our own switch. */
export function MotionProvider({ reduce, children }: { reduce: boolean; children: ReactNode }) {
  return <MotionConfig reducedMotion={reduce ? 'always' : 'user'}>{children}</MotionConfig>;
}
