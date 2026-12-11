import { useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

import { cn } from '@/shared/lib/utils';

import type { HeroMedia } from '../types';

interface BackgroundVideoProps {
  className?: string;
  media: HeroMedia;
}

export function BackgroundVideo({ className, media }: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (inView && !reduced) {
      video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [inView, reduced]);

  return (
    <video
      aria-hidden
      className={cn('absolute inset-0 size-full object-cover', className)}
      loop
      muted
      playsInline
      poster={media.poster}
      preload="metadata"
      ref={ref}
      tabIndex={-1}
    >
      {media.videoWebm ? <source src={media.videoWebm} type="video/webm" /> : null}
      {media.videoMp4 ? <source src={media.videoMp4} type="video/mp4" /> : null}
    </video>
  );
}
