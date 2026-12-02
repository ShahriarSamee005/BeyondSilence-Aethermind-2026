import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Page-width container for landing sections. */
export const container = 'mx-auto w-full max-w-[1200px] px-4 md:px-6';

/** Vertical rhythm between landing sections. */
export const sectionY = 'py-20 md:py-28';

/** Eyebrow + h2 + optional intro, shared by every landing section. */
export function SectionHeader({
  id,
  eyebrow,
  title,
  body,
  align = 'left',
  size = 'lg',
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  body?: ReactNode;
  align?: 'left' | 'center';
  /** `md` for long, sentence-like titles. */
  size?: 'lg' | 'md';
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex max-w-3xl flex-col gap-3',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <p className="text-small font-semibold text-primary-text">{eyebrow}</p>
      <h2
        id={id}
        className={cn('font-extrabold text-balance', size === 'lg' ? 'text-display-lg' : 'text-h1')}
      >
        {title}
      </h2>
      {body && <p className="text-body-lg font-normal text-muted-foreground">{body}</p>}
    </div>
  );
}

/** Icon in a soft rounded tile (27% radius, like the logo). */
export function IconTile({
  icon: Icon,
  solid = false,
  className,
}: {
  icon: LucideIcon;
  solid?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-grid size-12 shrink-0 place-items-center rounded-[27%]',
        solid
          ? 'bg-primary text-primary-foreground'
          : 'border-[1.5px] border-primary/50 bg-primary-soft text-primary-text',
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
    </span>
  );
}
