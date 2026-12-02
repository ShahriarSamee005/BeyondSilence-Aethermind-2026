'use client';

import { FlipHorizontal2, Pause, Play } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { HandStage, StageChip } from '@/components/common/HandStage';
import { Chip } from '@/components/ui/chip';
import { formatNumber } from '@/lib/format';
import { hasSignClip } from '@/lib/media';
import { cn } from '@/lib/utils';
import type { Sign } from '@/services/types';
import { useSettings, type VideoSpeed } from '@/stores/settings';
import { useHydrated } from '@/stores/useHydrated';
import { useReduceMotion } from '@/stores/useReduceMotion';

const SPEEDS: VideoSpeed[] = [0.5, 0.75, 1];

/**
 * Lesson video (design.md §6.9): loops, play/pause, 0.5× / 0.75× / 1×, mirror.
 * Until the team's clip exists (`lib/media.ts`), the drawn hand stands in and the same
 * controls drive it, with a note saying the clip is being recorded.
 * The chosen speed is remembered (settings store).
 */
export function SignVideoPlayer({ sign, className }: { sign: Sign; className?: string }) {
  const t = useTranslations('player');
  const locale = useLocale();
  const hydrated = useHydrated();
  const reduce = useReduceMotion();
  const storedSpeed = useSettings((s) => s.videoSpeed);
  const setSpeed = useSettings((s) => s.setVideoSpeed);
  const speed = hydrated ? storedSpeed : 1;
  const [playing, setPlaying] = useState(true);
  const [mirrored, setMirrored] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const clip = hasSignClip(sign.id);
  const word = sign.word[locale as 'en' | 'bn'];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = speed;
    if (playing && !reduce) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }, [speed, playing, reduce]);

  const isPlaying = playing && !reduce;

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {clip ? (
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-brand-logo">
          <video
            ref={videoRef}
            className={cn('size-full object-cover', mirrored && '-scale-x-100')}
            poster={sign.media.front.poster}
            loop
            muted
            playsInline
            autoPlay={!reduce}
            preload="metadata"
            aria-label={t('label', { word })}
          >
            {sign.media.front.webm && <source src={sign.media.front.webm} type="video/webm" />}
            <source src={sign.media.front.mp4} type="video/mp4" />
          </video>
        </div>
      ) : (
        <div role="img" aria-label={t('placeholderLabel', { word })}>
          <HandStage moving={isPlaying} speed={speed} mirrored={mirrored}>
            <StageChip className="absolute top-4 left-4">{word}</StageChip>
          </HandStage>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          disabled={reduce && !clip}
          className="inline-flex size-11 items-center justify-center rounded-md border border-border-strong bg-surface transition-colors hover:bg-surface-hover disabled:opacity-50"
        >
          {isPlaying ? (
            <Pause aria-hidden="true" className="size-5" strokeWidth={1.75} />
          ) : (
            <Play aria-hidden="true" className="size-5" strokeWidth={1.75} />
          )}
          <span className="sr-only">{isPlaying ? t('pause') : t('play')}</span>
        </button>
        <div role="group" aria-label={t('speed')} className="flex gap-1.5">
          {SPEEDS.map((s) => (
            <Chip
              key={s}
              selected={speed === s}
              onClick={() => setSpeed(s)}
              className="px-3 tabular-nums"
            >
              {t('speedValue', { value: formatNumber(s, locale) })}
            </Chip>
          ))}
        </div>
        <Chip selected={mirrored} onClick={() => setMirrored((m) => !m)} className="px-3">
          <FlipHorizontal2 aria-hidden="true" strokeWidth={1.75} />
          {t('mirror')}
        </Chip>
      </div>

      {!clip && <p className="text-small text-muted-foreground">{t('placeholder')}</p>}
    </div>
  );
}
