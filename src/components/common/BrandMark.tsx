import { Hand } from 'lucide-react';

/** Small branded mark used on the redirect and 404 pages. Decorative (the real logo comes in P1). */
export function BrandMark() {
  return (
    <span
      aria-hidden="true"
      className="inline-grid size-16 place-items-center rounded-full bg-honey text-on-honey shadow-glow"
    >
      <Hand className="size-8" strokeWidth={1.75} />
    </span>
  );
}
