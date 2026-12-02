'use client';

import { useTranslations } from 'next-intl';
import { useId } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { isActive } from '@/lib/nav';
import { cn } from '@/lib/utils';
import type { DemoRole } from '@/stores/demo';

const ROLES: DemoRole[] = ['learner', 'teacher'];
const TEACHER_HREF = '/app/teacher';

/**
 * "Demo as: Learner | Teacher" (design.md §5.1). Lets judges jump between the B2C and
 * B2B views: the pressed button follows the page, and picking one opens that view.
 */
export function DemoRoleSwitch({
  className,
  hideLabel = false,
}: {
  className?: string;
  hideLabel?: boolean;
}) {
  const t = useTranslations('common.demo');
  const pathname = usePathname();
  const router = useRouter();
  const labelId = useId();
  const viewAs: DemoRole = isActive(pathname, TEACHER_HREF) ? 'teacher' : 'learner';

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
            onClick={() => router.push(role === 'teacher' ? TEACHER_HREF : '/app')}
            className="min-h-11 rounded-[10px] px-3 text-small font-semibold text-muted-foreground transition-colors duration-150 hover:text-foreground aria-pressed:bg-surface aria-pressed:text-foreground aria-pressed:shadow-xs"
          >
            {t(role)}
          </button>
        ))}
      </div>
    </div>
  );
}
