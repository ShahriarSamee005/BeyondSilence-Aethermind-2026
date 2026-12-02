/**
 * Shared look for small neutral controls (language, theme, motion) until the
 * shadcn Button lands in P1: surface fill, hairline border, 14 px radius,
 * semibold label, 44 px tap target. Pressed/selected = primary-soft + primary-text.
 */
export const controlClass =
  'inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-4 font-semibold text-foreground transition-colors hover:bg-surface-hover aria-pressed:border-primary aria-pressed:bg-primary-soft aria-pressed:text-primary-text';
