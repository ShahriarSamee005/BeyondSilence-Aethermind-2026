'use client';

import { Progress as ProgressPrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/** Linear progress (0–100). Give it an `aria-label` or `aria-labelledby`. */
export function Progress({
  className,
  value = 0,
  indicatorClassName,
  ...props
}: ComponentProps<typeof ProgressPrimitive.Root> & { indicatorClassName?: string }) {
  const v = Math.min(100, Math.max(0, value ?? 0));
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={v}
      className={cn(
        'relative h-2.5 w-full overflow-hidden rounded-full bg-background-3',
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={cn(
          'h-full rounded-full bg-primary transition-[width] duration-400 ease-out',
          indicatorClassName,
        )}
        style={{ width: `${v}%` }}
      />
    </ProgressPrimitive.Root>
  );
}
