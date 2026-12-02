'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { Dialog as SheetPrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { CloseButton, DialogOverlay } from './dialog';

/** Sheet: a Radix Dialog that slides in from an edge (mobile menus, side panels). */
export const Sheet = SheetPrimitive.Root;
export const SheetTrigger = SheetPrimitive.Trigger;
export const SheetClose = SheetPrimitive.Close;

const sheetVariants = cva(
  'fixed z-50 flex flex-col gap-4 overflow-y-auto bg-background-2 p-6 text-foreground shadow-card',
  {
    variants: {
      side: {
        left: 'inset-y-0 left-0 w-[min(20rem,85vw)] border-r border-border data-[state=closed]:animate-slide-out-left data-[state=open]:animate-slide-in-left',
        /** Full-screen from the top (marketing mobile menu). */
        full: 'inset-0 data-[state=closed]:animate-slide-out-top data-[state=open]:animate-slide-in-top',
      },
    },
    defaultVariants: { side: 'left' },
  },
);

export function SheetContent({
  className,
  children,
  side,
  ...props
}: ComponentProps<typeof SheetPrimitive.Content> & VariantProps<typeof sheetVariants>) {
  return (
    <SheetPrimitive.Portal>
      <DialogOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-lenis-prevent
        className={cn(sheetVariants({ side }), className)}
        {...props}
      >
        {children}
        <CloseButton className="absolute top-3 right-3" />
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
}

export function SheetTitle({ className, ...props }: ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title data-slot="sheet-title" className={cn('text-h3', className)} {...props} />
  );
}

export function SheetDescription({
  className,
  ...props
}: ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn('font-normal text-muted-foreground', className)}
      {...props}
    />
  );
}
