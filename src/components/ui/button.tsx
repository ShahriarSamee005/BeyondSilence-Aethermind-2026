import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/**
 * Button (design.md §4.3, §7). Every size keeps a 44 px minimum tap target.
 * Press: scale 0.97. Radius 14 px (`rounded-md`). Labels 600 weight.
 */
export const buttonVariants = cva(
  'relative inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-[background-color,border-color,color,scale] duration-150 ease-out select-none active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-busy:cursor-progress [&_svg]:size-5 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary-hover',
        secondary:
          'border-[1.5px] border-primary/50 bg-primary-soft text-primary-text hover:border-primary',
        outline: 'border border-border-strong bg-surface text-foreground hover:bg-surface-hover',
        ghost: 'text-foreground hover:bg-surface-hover',
        destructive: 'bg-accent text-accent-foreground hover:bg-accent/90',
      },
      size: {
        sm: 'min-h-11 px-3 text-small',
        md: 'min-h-11 px-5',
        lg: 'min-h-13 px-6 text-body-lg',
        icon: 'size-11',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child element (e.g. a Link) with button styles. */
    asChild?: boolean;
    /** Shows a spinner, sets aria-busy and disables the button. */
    loading?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button';
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={asChild ? undefined : disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading && <Loader2 aria-hidden="true" className="animate-spin" strokeWidth={1.75} />}
          {children}
        </>
      )}
    </Comp>
  );
}
