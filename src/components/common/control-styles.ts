/** Shared look for the small toggle buttons (language, theme): 44 px, 14 px radius. */
export const controlClass =
  'inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-4 font-semibold text-foreground transition-colors hover:bg-surface-hover aria-pressed:border-primary aria-pressed:bg-primary-soft aria-pressed:text-primary-text';

/** Icon-only variant for top bars: a 44 px square, no border until hover. */
export const iconControlClass =
  'inline-grid size-11 shrink-0 place-items-center rounded-md text-foreground transition-colors hover:bg-surface-hover';
