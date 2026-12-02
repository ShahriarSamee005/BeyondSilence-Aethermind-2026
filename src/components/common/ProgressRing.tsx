'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useReduceMotion } from '@/stores/useReduceMotion';

/**
 * Circular progress (0–100). Fills from 0 over 900 ms when it scrolls into view
 * (design.md §4.3); with reduce motion it is drawn full straight away.
 * `label` is the accessible name, e.g. "Daily goal: 7 of 10 minutes".
 */
export function ProgressRing({
  value,
  label,
  size = 96,
  stroke = 10,
  children,
  className,
}: {
  value: number;
  label: string;
  size?: number;
  stroke?: number;
  children?: ReactNode;
  className?: string;
}) {
  const reduce = useReduceMotion();
  const v = Math.min(100, Math.max(0, value)) / 100;
  const r = (size - stroke) / 2;

  return (
    <div
      role="img"
      aria-label={label}
      className={cn('relative inline-grid shrink-0 place-items-center', className)}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className="stroke-background-3"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          className="stroke-primary"
          initial={{ pathLength: reduce ? v : 0 }}
          whileInView={{ pathLength: v }}
          viewport={{ once: true }}
          transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <span aria-hidden="true" className="relative text-center font-extrabold tabular-nums">
        {children}
      </span>
    </div>
  );
}
