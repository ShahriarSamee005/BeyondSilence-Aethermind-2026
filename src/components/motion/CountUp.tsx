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
  suffix = '',
  durationSec = 1.2,
  className,
}: {
  value: number;
  suffix?: string;
  durationSec?: number;
  className?: string;
}) {
  const locale = useLocale();
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReduceMotion();
  const final = `${formatNumber(value, locale)}${suffix}`;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduce) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const counter = { n: 0 };
        el.textContent = `${formatNumber(0, locale)}${suffix}`;
        gsap.to(counter, {
          n: value,
          duration: durationSec,
          ease: gsapEase.out,
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => {
            el.textContent = `${formatNumber(Math.round(counter.n), locale)}${suffix}`;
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
    { dependencies: [value, locale, reduce, suffix], revertOnUpdate: true },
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
