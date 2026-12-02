import { cn } from '@/lib/utils';

/**
 * Beyond Silence mark: the flag's red disc on `brand-logo` green, with two white
 * waves rising from it ("sound becomes shape"). Same drawing as src/app/icon.svg.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={cn('size-9 shrink-0', className)}
    >
      <rect width="64" height="64" rx="17" className="fill-brand-logo" />
      <circle cx="26" cy="32" r="11" className="fill-accent" />
      <g fill="none" strokeWidth="4.5" strokeLinecap="round" className="stroke-white">
        <path d="M38.02 19.98A17 17 0 0 1 38.02 44.02" />
        <path d="M42.97 15.03A24 24 0 0 1 42.97 48.97" />
      </g>
    </svg>
  );
}

/** Mark + wordmark. `name` comes from i18n (common.appName) at the call site. */
export function Logo({
  name,
  className,
  wordmarkClassName,
}: {
  name: string;
  className?: string;
  wordmarkClassName?: string;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark />
      <span
        className={cn('text-h3 font-extrabold tracking-tight text-foreground', wordmarkClassName)}
      >
        {name}
      </span>
    </span>
  );
}
