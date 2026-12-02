import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/**
 * Chip: a toggle (filters, categories). 14 px radius, 44 px tall.
 * Selected state uses `aria-pressed`, so screen readers announce it too.
 */
export const chipClass =
  'inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-4 font-semibold text-foreground transition-colors duration-150 hover:bg-surface-hover active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-pressed:border-primary aria-pressed:bg-primary-soft aria-pressed:text-primary-text [&_svg]:size-5 [&_svg]:shrink-0';

export function Chip({
  className,
  selected,
  type = 'button',
  ...props
}: ComponentProps<'button'> & { selected?: boolean }) {
  return (
    <button
      data-slot="chip"
      type={type}
      aria-pressed={selected}
      className={cn(chipClass, className)}
      {...props}
    />
  );
}
