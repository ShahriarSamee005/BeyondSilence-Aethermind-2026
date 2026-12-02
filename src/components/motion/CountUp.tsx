'use client';

import { useLocale } from 'next-intl';
import { useRef } from 'react';
import { formatNumber } from '@/lib/format';
import { gsap, useGSAP } from '@/lib/gsap';
import { gsapEase } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { useReduceMotion } from '@/stores/useReduceMotion';

/**
 * Counts from 0 to `value` once, when it scrolls into view (GSAP ScrollTrigger).
 * The final number is in the HTML from the start (no-JS, reduce motion, screen
 * readers). The animated digits are aria-hidden; the real value is sr-only.
 */
export function CountUp({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  durationSec = 1.2,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  /** Fraction digits shown while counting and at the end (1.7 → `decimals={1}`). */
  decimals?: number;
  durationSec?: number;
  className?: string;
}) {
  const locale = useLocale();
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReduceMotion();
  const fmt = (n: number) =>
    `${prefix}${formatNumber(n, locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;
  const final = fmt(value);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduce) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const counter = { n: 0 };
        el.textContent = fmt(0);
        gsap.to(counter, {
          n: value,
          duration: durationSec,
          ease: gsapEase.out,
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => {
            el.textContent = fmt(counter.n);
          },
          onComplete: () => {
            el.textContent = final;
          },
        });
        return () => {
          el.textContent = final;
        };
      });
      return () => mm.revert();
    },
    { dependencies: [value, locale, reduce, prefix, suffix, decimals], revertOnUpdate: true },
  );

  return (
    <span className={cn('tabular-nums', className)}>
      <span ref={ref} aria-hidden="true">
        {final}
      </span>
      <span className="sr-only">{final}</span>
    </span>
  );
}
