import { cn } from '@/shared/lib/utils';
import { VideoLoop } from '@/shared/motion/media/video-loop';
import { ScrollReveal } from '@/shared/motion/scroll/scroll-reveal';

import { CaseImg } from './CaseImg';
import type { CaseImage, CaseVideo } from './types';

export type CaseHeroMediaProps = {
  /** A looping product video under the hero, or a feature picture that rises in. */
  video?: CaseVideo;
  image?: CaseImage;
  className?: string;
  /** Aspect classes for the frame. */
  frameClassName?: string;
  /** Extra classes for the video, e.g. `object-contain` with a fade mask. */
  videoClassName?: string;
};

/** Looping muted product video (or a still that rises in) directly under the hero. */
export function CaseHeroMedia({
  className,
  frameClassName,
  image,
  video,
  videoClassName,
}: CaseHeroMediaProps) {
  if (video) {
    return (
      <div
        aria-label={video.label}
        className={cn(
          'relative aspect-[3/2] w-full bg-primary-soft dark:bg-neutral-1850',
          frameClassName,
          className,
        )}
        data-nav-tone="on-light"
        data-nav-tone-stays-light
        role="img"
      >
        <VideoLoop
          className={cn('object-[50%_55%]', videoClassName)}
          mobileSrc={video.mobileSrc}
          poster={video.poster}
          preload="none"
          src={video.src}
        />
      </div>
    );
  }
  if (!image) return null;

  return (
    <ScrollReveal className={className}>
      <div
        className={cn('aspect-[1440/966] w-full overflow-hidden', frameClassName)}
        data-nav-tone="on-light"
        data-nav-tone-stays-light
      >
        <CaseImg className="size-full object-cover" image={image} />
      </div>
    </ScrollReveal>
  );
}
