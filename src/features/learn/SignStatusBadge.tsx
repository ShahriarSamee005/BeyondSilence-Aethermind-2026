import { CircleCheck, CircleDashed, Sprout } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import type { SignStatus } from '@/services/types';

const style = {
  new: { variant: 'neutral', Icon: CircleDashed },
  learning: { variant: 'warning', Icon: Sprout },
  mastered: { variant: 'primary', Icon: CircleCheck },
} as const;

/** New / Learning / Mastered: icon + word, never colour alone. */
export function SignStatusBadge({ status, className }: { status: SignStatus; className?: string }) {
  const t = useTranslations('app.status');
  const { variant, Icon } = style[status];
  return (
    <Badge variant={variant} className={className}>
      <Icon aria-hidden="true" strokeWidth={1.75} />
      {t(status)}
    </Badge>
  );
}
