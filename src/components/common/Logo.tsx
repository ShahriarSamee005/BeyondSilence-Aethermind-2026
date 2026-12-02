import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * The team's Beyond Silence logo (source: /logo.jpg, resized into public/brand/).
 * Decorative (alt=""): the app name always sits next to it or in a labelled link.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/logo-96.png"
      alt=""
      width={96}
      height={96}
      className={cn('size-9 shrink-0 rounded-[27%]', className)}
    />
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
