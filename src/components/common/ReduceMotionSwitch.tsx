'use client';

import { useTranslations } from 'next-intl';
import { useId } from 'react';
import { cn } from '@/lib/utils';
import { useSettings } from '@/stores/settings';
import { useHydrated } from '@/stores/useHydrated';
import { usePrefersReducedMotion } from '@/stores/useReduceMotion';

/** In-app "Reduce motion" switch (settings store). Also tells the user what their OS asks for. */
export function ReduceMotionSwitch({ className }: { className?: string }) {
  const t = useTranslations('common.reduceMotion');
  const hydrated = useHydrated();
  const value = useSettings((s) => s.reduceMotion);
  const setReduceMotion = useSettings((s) => s.setReduceMotion);
  const osReduce = usePrefersReducedMotion();
  const hintId = useId();
  const checked = hydrated && value;

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={hintId}
        onClick={() => setReduceMotion(!checked)}
        className="group inline-flex min-h-11 w-fit items-center gap-3 rounded-md border border-border-strong bg-surface px-4 font-medium text-ink transition-colors hover:bg-surface-2"
      >
        <span
          aria-hidden="true"
          className="relative inline-flex h-6 w-10 shrink-0 items-center rounded-full bg-border-strong p-0.5 transition-colors group-aria-checked:bg-honey"
        >
          <span className="size-5 rounded-full bg-surface shadow-sm transition-transform group-aria-checked:translate-x-4" />
        </span>
        {t('label')}
      </button>
      <p id={hintId} className="text-small text-ink-muted">
        {osReduce ? t('systemOn') : t('systemOff')}
      </p>
    </div>
  );
}
