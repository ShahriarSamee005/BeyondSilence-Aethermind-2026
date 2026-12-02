import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

/**
 * UN Sustainable Development Goal badge, as text in our own tokens (no official
 * SDG colours or icons, see design.md §2.3).
 */
export function SdgBadge({ goal, className }: { goal: 4 | 10; className?: string }) {
  const t = useTranslations('common.sdg');
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-2 rounded-sm border border-border bg-surface py-1 pr-3 pl-1 text-small font-semibold',
        className,
      )}
    >
      <span className="inline-grid min-w-8 place-items-center rounded-[8px] bg-primary px-1.5 py-0.5 font-extrabold text-primary-foreground tabular-nums">
        {t(`number${goal}`)}
      </span>
      {t(`goal${goal}`)}
    </span>
  );
}
