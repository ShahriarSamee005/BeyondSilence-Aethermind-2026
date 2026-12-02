'use client';

import { Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';
import { HandStage, StageChip, ViewfinderCorners } from '@/components/common/HandStage';
import { SimulatedTag } from '@/components/common/SimulatedTag';
import { cn } from '@/lib/utils';

export type StagePhase = 'idle' | 'countdown' | 'recording' | 'analyzing' | 'done';

/**
 * The practice / translate camera in `video` mode (techspec §7): a pre-recorded attempt
 * clip when the team has one, otherwise the drawn hand. Shows the framing guide, the
 * 3-2-1 countdown, "Recording…" and "Checking…" states, and the honesty tag at all times.
 */
export function CameraStage({
  phase,
  count,
  clip,
  label,
  mode,
  className,
}: {
  phase: StagePhase;
  count: number;
  clip: string | null;
  label: string;
  mode: 'practice' | 'translate';
  className?: string;
}) {
  const t = useTranslations('camera');
  const videoRef = useRef<HTMLVideoElement>(null);
  const recording = phase === 'recording';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (recording) {
      video.currentTime = 0;
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [recording]);

  return (
    <div role="group" aria-label={label} className={cn('relative', className)}>
      <HandStage moving={recording} showHand={!clip} className="aspect-[4/5] sm:aspect-[4/3]">
        {clip && (
          <video
            ref={videoRef}
            src={clip}
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 -z-10 size-full -scale-x-100 object-cover"
          />
        )}
        <ViewfinderCorners />
        {/* Framing guide: head + chest box. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-[22%] top-[10%] bottom-[8%] rounded-[40%_40%_16px_16px] border-2 border-dashed border-white/35"
        />

        {recording ? (
          <StageChip className="absolute top-8 left-8">
            <span className="size-2.5 animate-pulse rounded-full bg-accent" />
            {t('recording')}
          </StageChip>
        ) : (
          <StageChip className="absolute top-8 left-8">
            {t(mode === 'practice' ? 'chip' : 'chipTranslate')}
          </StageChip>
        )}
        {/* The honesty tag (R3) stays on the stage at every size. */}
        <SimulatedTag
          kind={mode === 'practice' ? 'feedback' : 'result'}
          className="absolute bottom-8 left-8 border-transparent"
        />

        <AnimatePresence>
          {phase === 'countdown' && (
            <motion.span
              key={count}
              initial={{ scale: 1.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 grid place-items-center text-[6rem] leading-none font-extrabold tabular-nums drop-shadow-lg"
            >
              {count}
            </motion.span>
          )}
        </AnimatePresence>

        {phase === 'analyzing' && (
          <div className="absolute inset-0 grid place-items-center bg-black/45">
            <span className="inline-flex items-center gap-3 text-body-lg font-semibold">
              <Loader2 aria-hidden="true" className="size-6 animate-spin" strokeWidth={1.75} />
              {t('analyzing')}
            </span>
          </div>
        )}
      </HandStage>
      <p className="mt-2 text-small text-muted-foreground">{t('framing')}</p>

      {/* Phase changes announced to screen readers. */}
      <p className="sr-only" aria-live="polite">
        {phase === 'countdown'
          ? t('countdownLive', { count })
          : phase === 'recording'
            ? t('recording')
            : phase === 'analyzing'
              ? t('analyzing')
              : ''}
      </p>
    </div>
  );
}
