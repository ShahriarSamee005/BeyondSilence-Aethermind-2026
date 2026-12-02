import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * KPI tile: label, big number (800 + tabular-nums), optional hint and icon tile.
 * `hero` makes the icon tile solid primary (use once per screen); otherwise it is
 * a ghost tile.
 */
export function KpiTile({
  label,
  value,
  hint,
  icon: Icon,
  hero = false,
  className,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: LucideIcon;
  hero?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex items-start gap-4 rounded-lg border border-border bg-surface p-5 shadow-card',
        className,
      )}
    >
      {Icon && (
        <span
          className={cn(
            'inline-grid size-12 shrink-0 place-items-center rounded-[27%]',
            hero
              ? 'bg-primary text-primary-foreground'
              : 'border-[1.5px] border-primary/50 bg-primary-soft text-primary-text',
          )}
        >
          <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
        </span>
      )}
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-small font-semibold text-muted-foreground">{label}</span>
        <span className="text-h1 leading-none font-extrabold tabular-nums">{value}</span>
        {hint && <span className="text-small text-muted-foreground">{hint}</span>}
      </div>
    </div>
  );
}
