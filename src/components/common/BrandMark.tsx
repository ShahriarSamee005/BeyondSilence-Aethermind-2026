import { Hand } from 'lucide-react';

/**
 * Small branded mark used on the redirect and 404 pages. Decorative (the real
 * logo comes in P1). `--brand-logo` green is reserved for logo backgrounds.
 */
export function BrandMark() {
  return (
    <span
      aria-hidden="true"
      className="inline-grid size-16 place-items-center rounded-[27%] bg-brand-logo text-white"
    >
      <Hand className="size-8" strokeWidth={1.75} />
    </span>
  );
}
