import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/** Input: background-3 fill, strong border (3:1), 14 px radius, 44 px tall. */
export const inputClass =
  'min-h-11 w-full min-w-0 rounded-md border border-border-strong bg-background-3 px-4 text-foreground transition-colors duration-150 hover:border-foreground/40 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-accent';

export function Input({ className, type = 'text', ...props }: ComponentProps<'input'>) {
  return <input data-slot="input" type={type} className={cn(inputClass, className)} {...props} />;
}
