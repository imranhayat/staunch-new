import { cn } from '@/shared/lib/utils';
import { Marquee } from '@/shared/motion/loop/marquee';
import { HoverZoom } from '@/shared/motion/reveal/hover-zoom';

import { CaseImg } from './CaseImg';
import type { CaseImage } from './types';

export type ScreensMarqueeProps = {
  images: readonly CaseImage[];
  durationSeconds?: number;
  /** Radius and fit of each screen. */
  radiusClassName?: string;
  fit?: 'contain' | 'cover';
  /** Fixed width of each screen in px; leave out to follow each picture's own ratio. */
  itemWidth?: number;
  /** Show the Pause / Play button (default). */
  pausable?: boolean;
  className?: string;
};

const HEIGHT = 513;

/** Endless strip of product screens that pauses while hovered; each screen zooms on hover. */
export function ScreensMarquee({
  className,
  durationSeconds = 40,
  fit = 'cover',
  images,
  itemWidth,
  pausable,
  radiusClassName = 'rounded-3xl',
}: ScreensMarqueeProps) {
  return (
    <div className={cn('bg-white py-(--section-gap) dark:bg-neutral-2200', className)}>
      <Marquee
        durationSeconds={durationSeconds}
        fade={false}
        gapPx={24}
        pausable={pausable}
        pauseOnHover
      >
        {images.map((image) => (
          <li className="shrink-0" key={image.src}>
            <HoverZoom
              className={radiusClassName}
              style={{
                aspectRatio: itemWidth ? undefined : `${image.width} / ${image.height}`,
                height: HEIGHT,
                width: itemWidth,
              }}
            >
              <CaseImg
                className={cn('size-full', fit === 'cover' ? 'object-cover' : 'object-contain')}
                image={image}
              />
            </HoverZoom>
          </li>
        ))}
      </Marquee>
    </div>
  );
}
