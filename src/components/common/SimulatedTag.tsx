import { FlaskConical } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

/**
 * Honesty tag (rule R3): shown on EVERY mocked AI output, on every screen size.
 * Never hide it behind a breakpoint.
 */
export function SimulatedTag({
  kind = 'result',
  className,
}: {
  kind?: 'result' | 'feedback';
  className?: string;
}) {
  const t = useTranslations('common.simulated');
  return (
    <Badge variant="outline" className={cn('shrink-0', className)}>
      <FlaskConical aria-hidden="true" strokeWidth={1.75} />
      {t(kind)}
    </Badge>
  );
}
