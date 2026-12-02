import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/** Card: surface, hairline border, per-mode shadow, 20 px radius. */
export const cardVariants = cva('rounded-lg border bg-surface text-foreground shadow-card', {
  variants: {
    tone: {
      default: 'border-border',
      /** The one hero card on a screen: primary-soft fill, 1.5 px primary border. */
      hero: 'border-[1.5px] border-primary bg-primary-soft',
      /** Premium-locked content. */
      locked: 'border-dashed border-border-strong bg-background-2',
    },
    interactive: {
      true: 'transition-colors duration-150 hover:bg-surface-hover',
      false: '',
    },
  },
  defaultVariants: { tone: 'default', interactive: false },
});

export function Card({
  className,
  tone,
  interactive,
  ...props
}: ComponentProps<'div'> & VariantProps<typeof cardVariants>) {
  return (
    <div
      data-slot="card"
      className={cn(cardVariants({ tone, interactive }), className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn('flex flex-col gap-1.5 p-6', className)}
      {...props}
    />
  );
}

export function CardTitle({ className, children, ...props }: ComponentProps<'h3'>) {
  return (
    <h3 data-slot="card-title" className={cn('text-h3', className)} {...props}>
      {children}
    </h3>
  );
}

export function CardDescription({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      data-slot="card-description"
      className={cn('font-normal text-muted-foreground', className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-content" className={cn('px-6 pb-6', className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cn('flex items-center gap-3 px-6 pb-6', className)}
      {...props}
    />
  );
}
