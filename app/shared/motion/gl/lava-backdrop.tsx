import { useRef } from 'react';

import { cn } from '@/shared/lib/utils';

import { GradientLava, type GradientLavaProps } from './gradient-lava';
import { useViewportGate } from './use-viewport-gate';

export type LavaBackdropProps = Partial<Omit<GradientLavaProps, 'active' | 'className'>> & {
  /** Classes for the absolutely positioned wrapper. */
  className?: string;
  /** Mount the canvas this far before it enters the viewport. Default '80px 0px'. */
  rootMargin?: string;
};

/**
 * Absolutely positioned animated lava backdrop for a section or footer. Catalog name: lava-backdrop.
 * Mounts the WebGL canvas just before it scrolls into view and pauses it off-screen, so scrolling
 * back does not remount the GL context. Speed is 0 under reduced motion (handled by GradientLava).
 * Defaults are the source footer preset in brand colours. Put it in a `relative` parent.
 */
export function LavaBackdrop({
  color1 = 'var(--color-site-brand)',
  color2 = 'var(--color-site-brand)',
  color3 = 'var(--color-site-bg-dark)',
  scale = 0.52,
  rotation = 114,
  proportion = 100,
  softness = 100,
  distortion = 7,
  swirl = 18,
  swirlIterations = 8,
  shape = 'edge',
  shapeSize = 12,
  seed = 7170,
  speed = 0.25,
  maxPixelRatio,
  className,
  rootMargin = '80px 0px',
}: LavaBackdropProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { isVisible, hasBeenVisible } = useViewportGate(rootRef, rootMargin);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 z-0 overflow-hidden', className)}
    >
      <div className="h-full w-full bg-site-bg-dark">
        {hasBeenVisible ? (
          <GradientLava
            active={isVisible}
            color1={color1}
            color2={color2}
            color3={color3}
            distortion={distortion}
            maxPixelRatio={maxPixelRatio}
            proportion={proportion}
            rotation={rotation}
            scale={scale}
            seed={seed}
            shape={shape}
            shapeSize={shapeSize}
            softness={softness}
            speed={speed}
            swirl={swirl}
            swirlIterations={swirlIterations}
          />
        ) : null}
      </div>
    </div>
  );
}
