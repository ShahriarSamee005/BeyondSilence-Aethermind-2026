import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { HandLandmarks } from './HandLandmarks';

/**
 * The dark "video" frame used by the lesson player and the practice/translate camera.
 * Brand green in both themes, like a real feed. While no clip is recorded it shows the
 * drawn hand (tracked points); `moving` makes it sign, `speed` sets how fast.
 * Overlays (chips, countdown, controls) go in `children`.
 */
export function HandStage({
  moving = false,
  speed = 1,
  mirrored = false,
  showHand = true,
  children,
  className,
}: {
  moving?: boolean;
  speed?: number;
  mirrored?: boolean;
  showHand?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  const handStyle: CSSProperties = {
    animationDuration: `${1.6 / speed}s`,
    animationPlayState: moving ? 'running' : 'paused',
    transformOrigin: '50% 90%',
  };

  return (
    <div
      className={cn(
        'relative isolate aspect-[4/3] w-full overflow-hidden rounded-xl bg-brand-logo text-white',
        className,
      )}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/0 via-black/10 to-black/45" />
      {showHand && (
        <div className={cn('absolute inset-0 grid place-items-center', mirrored && '-scale-x-100')}>
          <div className="h-[72%] animate-sign" style={handStyle}>
            <HandLandmarks className="h-full w-auto" />
          </div>
        </div>
      )}
      {children}
    </div>
  );
}

/** Viewfinder corners for camera-style frames. */
export function ViewfinderCorners({ className }: { className?: string }) {
  const corner = 'absolute size-7 border-white/70';
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-5', className)}>
      <span className={cn(corner, 'top-0 left-0 rounded-tl-lg border-t-[3px] border-l-[3px]')} />
      <span className={cn(corner, 'top-0 right-0 rounded-tr-lg border-t-[3px] border-r-[3px]')} />
      <span className={cn(corner, 'bottom-0 left-0 rounded-bl-lg border-b-[3px] border-l-[3px]')} />
      <span
        className={cn(corner, 'right-0 bottom-0 rounded-br-lg border-r-[3px] border-b-[3px]')}
      />
    </div>
  );
}

/** Small dark chip that sits on a HandStage. */
export function StageChip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-sm bg-black/45 px-2.5 py-1 text-small font-semibold text-white',
        className,
      )}
    >
      {children}
    </span>
  );
}
