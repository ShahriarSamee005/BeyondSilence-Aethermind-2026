'use client';

import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';
import { gsapEase } from '@/lib/motion';
import { useReduceMotion } from '@/stores/useReduceMotion';

/**
 * Hero H1 whose words rise in one by one (GSAP SplitText). Splits by WORDS only, so
 * Bangla conjuncts are never broken. The text is in the HTML from the start; with
 * reduce motion nothing moves.
 */
export function SplitHeadline({
  id,
  text,
  className,
}: {
  id: string;
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReduceMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduce) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create(el, {
          type: 'words',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 35,
              opacity: 0,
              duration: 0.6,
              ease: gsapEase.out,
              stagger: 0.05,
            }),
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [reduce, text], revertOnUpdate: true },
  );

  return (
    <h1 ref={ref} id={id} className={className}>
      {text}
    </h1>
  );
}
