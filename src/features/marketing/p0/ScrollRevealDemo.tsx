'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { entrance, gsapEase, stagger } from '@/lib/motion';
import { useReduceMotion } from '@/stores/useReduceMotion';

/**
 * TEMPORARY (P0): GSAP ScrollTrigger demo. Children marked `data-reveal` fade in
 * ONCE when the group scrolls into view. Content is visible by default, so with
 * reduce motion (OS or in-app) nothing is hidden — the tween simply never runs.
 */
export function ScrollRevealDemo({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const reduce = useReduceMotion();

  useGSAP(
    () => {
      if (reduce) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-reveal]', {
          autoAlpha: 0,
          y: entrance.y,
          duration: entrance.duration,
          ease: gsapEase.out,
          stagger,
          scrollTrigger: { trigger: scope.current, start: 'top 80%', once: true },
        });
      });
      return () => mm.revert();
    },
    { scope, dependencies: [reduce], revertOnUpdate: true },
  );

  return <div ref={scope}>{children}</div>;
}
