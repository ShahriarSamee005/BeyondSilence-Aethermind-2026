'use client';

import { useTranslations } from 'next-intl';
import { useRef } from 'react';
import { CountUp } from '@/components/motion/CountUp';
import { gsap, useGSAP } from '@/lib/gsap';
import { useReduceMotion } from '@/stores/useReduceMotion';
import { container } from './shared';

/**
 * §6.1 #2 The problem. Desktop with motion: the section pins while the background
 * warms from grey (silence) to green light. Everywhere else it is a normal section
 * already in its warm, final state, so nothing is hidden.
 */
export function ProblemSection() {
  const t = useTranslations('landing.problem');
  const section = useRef<HTMLElement>(null);
  const warm = useRef<HTMLDivElement>(null);
  const reduce = useReduceMotion();

  useGSAP(
    () => {
      if (reduce || !section.current || !warm.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
        gsap.fromTo(
          warm.current,
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section.current,
              start: 'top top',
              end: '+=70%',
              scrub: true,
              pin: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: section, dependencies: [reduce], revertOnUpdate: true },
  );

  return (
    <section
      ref={section}
      aria-labelledby="problem-title"
      className="relative flex min-h-dvh items-center overflow-hidden bg-background-3"
    >
      <div ref={warm} aria-hidden="true" className="warm-light absolute inset-0" />
      <div className={`${container} relative flex flex-col gap-12 py-24 text-center`}>
        <p className="text-small font-semibold text-primary-text">{t('eyebrow')}</p>
        <dl className="grid gap-10 sm:grid-cols-2">
          <div className="flex flex-col items-center gap-2">
            <dt className="max-w-xs text-body-lg font-semibold text-muted-foreground">
              {t('deafLabel')}
            </dt>
            <dd className="order-first text-[clamp(3.5rem,2.5rem+5vw,6.5rem)] leading-none font-extrabold">
              <CountUp value={1.7} decimals={1} suffix={t('deafSuffix')} />
            </dd>
          </div>
          <div className="flex flex-col items-center gap-2">
            <dt className="max-w-xs text-body-lg font-semibold text-muted-foreground">
              {t('schoolsLabel')}
            </dt>
            <dd className="order-first text-[clamp(3.5rem,2.5rem+5vw,6.5rem)] leading-none font-extrabold">
              <CountUp value={7} prefix="~" suffix={t('schoolsSuffix')} />
            </dd>
          </div>
        </dl>
        <h2
          id="problem-title"
          className="mx-auto max-w-3xl text-display-lg font-extrabold text-balance"
        >
          {t('line')}
        </h2>
      </div>
    </section>
  );
}
