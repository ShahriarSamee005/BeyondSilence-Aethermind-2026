import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/** Loading placeholder. Decorative: pair it with an aria-busy region or a status text. */
export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn('animate-pulse rounded-md bg-background-3', className)}
      {...props}
    />
  );
}
