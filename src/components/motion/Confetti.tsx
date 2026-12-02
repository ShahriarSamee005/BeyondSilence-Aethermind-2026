'use client';

import { motion } from 'motion/react';
import { useReduceMotion } from '@/stores/useReduceMotion';

const COLORS = ['var(--primary)', 'var(--accent)', 'var(--warning)', 'var(--primary-soft)'];

/** Deterministic 0–1 noise, so the burst is pure (same pieces every render). */
function noise(i: number, k: number) {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const PIECES = Array.from({ length: 48 }, (_, i) => ({
  id: i,
  x: (noise(i, 1) - 0.5) * 900,
  y: 260 + noise(i, 2) * 420,
  rotate: (noise(i, 3) - 0.5) * 720,
  delay: noise(i, 4) * 0.15,
  size: 8 + noise(i, 5) * 8,
  color: COLORS[i % COLORS.length],
}));

/**
 * A short confetti burst for a passed practice (design.md §6.10). No library: a few
 * dozen Motion squares. Renders nothing with reduce motion. Remount (new `key`) to
 * play it again.
 */
export function Confetti() {
  const reduce = useReduceMotion();

  if (reduce) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-1/4 z-50 flex justify-center"
    >
      {PIECES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-[2px]"
          style={{ width: p.size, height: p.size * 0.6, background: p.color }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.x, y: [0, -180, p.y], opacity: [1, 1, 0], rotate: p.rotate }}
          transition={{ duration: 1.6, delay: p.delay, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}
