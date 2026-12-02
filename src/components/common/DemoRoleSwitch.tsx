'use client';

import { useTranslations } from 'next-intl';
import { useId } from 'react';
import { cn } from '@/lib/utils';
import { useDemo, type DemoRole } from '@/stores/demo';
import { useHydrated } from '@/stores/useHydrated';

const ROLES: DemoRole[] = ['learner', 'teacher'];

/**
 * "Demo as: Learner | Teacher" (design.md §5.1). Lets judges jump between the B2C and
 * B2B views. A labelled group of two pressed-state buttons.
 */
export function DemoRoleSwitch({
  className,
  hideLabel = false,
}: {
  className?: string;
  hideLabel?: boolean;
}) {
  const t = useTranslations('common.demo');
  const hydrated = useHydrated();
  const stored = useDemo((s) => s.viewAs);
  const setViewAs = useDemo((s) => s.setViewAs);
  const viewAs = hydrated ? stored : 'learner';
  const labelId = useId();

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <span
        id={labelId}
        className={cn('text-small font-semibold text-muted-foreground', hideLabel && 'sr-only')}
      >
        {t('label')}
      </span>
      <div
        role="group"
        aria-labelledby={labelId}
        className="inline-flex rounded-md bg-background-3 p-1"
      >
        {ROLES.map((role) => (
          <button
            key={role}
            type="button"
            aria-pressed={viewAs === role}
            onClick={() => setViewAs(role)}
            className="min-h-11 rounded-[10px] px-3 text-small font-semibold text-muted-foreground transition-colors duration-150 hover:text-foreground aria-pressed:bg-surface aria-pressed:text-foreground aria-pressed:shadow-xs"
          >
            {t(role)}
          </button>
        ))}
      </div>
    </div>
  );
}
