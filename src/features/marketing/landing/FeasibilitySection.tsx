'use client';

import { BadgeCheck, BrainCircuit, Camera, Database, FlaskConical, Waypoints } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useRef } from 'react';
import { formatNumber } from '@/lib/format';
import { gsap, useGSAP } from '@/lib/gsap';
import { useReduceMotion } from '@/stores/useReduceMotion';
import { container, IconTile, SectionHeader, sectionY } from './shared';

const STEPS = [
  { key: 'camera', icon: Camera },
  { key: 'landmarks', icon: Waypoints },
  { key: 'model', icon: BrainCircuit },
  { key: 'result', icon: BadgeCheck },
] as const;

/**
 * §6.1 #9 Built to be real: the plain-language pipeline. On desktop with motion, a line
 * draws through the steps as you scroll; otherwise the line is simply there.
 */
export function FeasibilitySection() {
  const t = useTranslations('landing.feasibility');
  const locale = useLocale();
  const list = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const reduce = useReduceMotion();

  useGSAP(
    () => {
      if (reduce || !list.current || !line.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
        gsap.fromTo(
          line.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: list.current,
              start: 'top 80%',
              end: 'bottom 55%',
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: list, dependencies: [reduce], revertOnUpdate: true },
  );

  return (
    <section aria-labelledby="feas-title" className="bg-background-2">
      <div className={`${container} ${sectionY}`}>
        <SectionHeader id="feas-title" eyebrow={t('eyebrow')} title={t('title')} body={t('body')} />

        <ol ref={list} className="relative mt-14 grid gap-8 lg:grid-cols-4 lg:gap-6">
          {/* Connecting line: vertical on mobile, horizontal (drawn on scroll) on desktop. */}
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 w-0.5 bg-primary/40 lg:hidden"
          />
          <span
            ref={line}
            aria-hidden="true"
            className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-0.5 origin-left bg-primary lg:block"
          />
          {STEPS.map(({ key, icon }, i) => (
            <li
              key={key}
              className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center"
            >
              <IconTile icon={icon} solid className="relative" />
              <div className="flex flex-col gap-1">
                <span className="text-small font-semibold text-muted-foreground">
                  {t('stepLabel', { n: formatNumber(i + 1, locale) })}
                </span>
                <h3 className="text-h3">{t(`${key}.title`)}</h3>
                <p className="font-normal text-muted-foreground">{t(`${key}.body`)}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <p className="flex items-start gap-3 rounded-lg border border-border bg-surface p-5">
            <Database
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-primary-text"
              strokeWidth={1.75}
            />
            <span>{t('datasets')}</span>
          </p>
          <p className="flex items-start gap-3 rounded-lg border border-border bg-surface p-5">
            <FlaskConical
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-primary-text"
              strokeWidth={1.75}
            />
            <span>
              <strong className="font-semibold">{t('honestTitle')}</strong> {t('honest')}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
