import { useInView } from 'motion/react';
import { useEffect, useRef } from 'react';

import { useMediaQuery } from '@/shared/lib/use-media-query';
import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

export type VideoLoopProps = {
  /** Poster still: shown while the video loads and under reduced motion. */
  poster?: string;
  /** One source, or several `{ src, type }` entries in order of preference. */
  src: string | readonly { src: string; type: string }[];
  className?: string;
  /** A lighter file for screens under 700px wide. The full one is used until the page knows the screen size. */
  mobileSrc?: string;
  /** `none` for a video below the fold: nothing is fetched until it scrolls into view. */
  preload?: 'metadata' | 'none';
};

const PHONE_QUERY = '(max-width: 699px)';

/**
 * Decorative muted looping video that plays only while on screen (catalog name: video-loop). It shows the poster
 * under reduced motion. Fills its positioned parent; stack it behind content.
 */
export function VideoLoop({
  className,
  mobileSrc,
  poster,
  preload = 'metadata',
  src,
}: VideoLoopProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const narrow = useMediaQuery(PHONE_QUERY);
  const file = mobileSrc && narrow && typeof src === 'string' ? mobileSrc : src;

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
      poster={poster}
      preload={preload}
      ref={ref}
      src={typeof file === 'string' ? file : undefined}
      tabIndex={-1}
    >
      {typeof file === 'string'
        ? null
        : file.map((source) => <source key={source.src} src={source.src} type={source.type} />)}
    </video>
  );
}
