import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/**
 * Badge / tag: 10 px radius, 600 weight, sentence case. Always text (and usually an
 * icon): colour never carries the meaning alone. No dot-in-pill.
 */
export const badgeVariants = cva(
  'inline-flex w-fit items-center gap-1.5 rounded-sm border px-2.5 py-1 text-small font-semibold whitespace-nowrap [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        neutral: 'border-border bg-background-3 text-foreground',
        primary: 'border-transparent bg-primary-soft text-primary-text',
        solid: 'border-transparent bg-primary text-primary-foreground',
        accent: 'border-transparent bg-accent-soft text-accent-text',
        warning: 'border-warning/50 bg-surface text-warning',
        outline: 'border-border-strong bg-surface text-foreground',
      },
    },
    defaultVariants: { variant: 'neutral' },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return (
    <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
