import { motion, useMotionValue } from 'motion/react';
import { useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { useLoopActive } from './use-loop-active';
import { useLoopingValue } from './use-looping-value';

export interface CircleTickerImage {
  src: string;
  alt: string;
}

export interface CircleTickerArm {
  /** Degrees of the arm around the wheel centre. Each arm carries one tile per end. */
  angle: number;
  front: CircleTickerImage;
  back: CircleTickerImage;
}

export interface CircleTickerProps {
  /** Tiles to place on the wheel. Pairs become arms spread evenly. Ignored when `arms` is set. */
  items?: CircleTickerImage[];
  /** Explicit arms, for full control of angles and pairing. */
  arms?: CircleTickerArm[];
  /** Seconds for one full turn. */
  durationSeconds?: number;
  /** Tile width in px. */
  tileWidth?: number;
  /** Tile height in px. */
  tileHeight?: number;
  /** Wheel diameter in px. Larger than the section so only an arc shows. */
  wheelSize?: number;
  /** Fade the wheel out toward the bottom edge. */
  fadeBottom?: boolean;
  /** Classes for the section frame (height, background, radius). */
  className?: string;
  /** Classes for the wheel position, e.g. its `top-*` offset. */
  wheelClassName?: string;
}

const FADE_MASK = 'mask-[linear-gradient(to_bottom,black_77%,transparent_100%)]';

/** Builds arms from a flat list: pairs of tiles, arms spread evenly over 180 degrees. */
function buildArms(items: CircleTickerImage[]): CircleTickerArm[] {
  const armCount = Math.ceil(items.length / 2);

  return Array.from({ length: armCount }, (_, index) => {
    const front = items[index * 2] as CircleTickerImage;

    return {
      angle: (index * 180) / armCount,
      front,
      back: items[index * 2 + 1] ?? front,
    };
  });
}

interface TileProps {
  image: CircleTickerImage;
  width: number;
  height: number;
}

function Tile({ image, width, height }: TileProps) {
  return (
    <div className="relative shrink-0 bg-site-bg-dark" style={{ width, height }}>
      <img
        alt={image.alt}
        className="size-full object-cover"
        height={height}
        loading="lazy"
        src={image.src}
        width={width}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/30 to-white/15" />
    </div>
  );
}

/**
 * Big slowly rotating wheel of image tiles (catalog name: `circle-ticker`).
 * Rotation is driven by motion; it pauses off-screen and in a hidden tab, and stays still under reduced motion.
 */
export function CircleTicker({
  items = [],
  arms,
  durationSeconds = 50,
  tileWidth = 110,
  tileHeight = 140,
  wheelSize = 1431,
  fadeBottom = true,
  className,
  wheelClassName = 'top-[117px] sm:top-[137px] md:top-[157px]',
}: CircleTickerProps) {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const rotate = useMotionValue(0);
  const active = useLoopActive(sectionRef);
  const resolvedArms = arms ?? buildArms(items);

  useLoopingValue(rotate, {
    from: 0,
    to: 360,
    durationSeconds,
    enabled: !reducedMotion,
    active,
  });

  return (
    <section
      aria-hidden="true"
      className={cn(
        'relative h-[560px] w-full overflow-hidden bg-site-bg-dark [overflow-anchor:none] sm:h-[700px] md:h-[860px]',
        className,
      )}
      ref={sectionRef}
    >
      <div className={cn('absolute inset-0', fadeBottom && FADE_MASK)}>
        <motion.div
          className={cn('absolute left-1/2', wheelClassName)}
          style={{ width: wheelSize, height: wheelSize, x: '-50%', scale: 1.1, rotate }}
        >
          {resolvedArms.map((arm) => (
            <div
              className="absolute top-1/2 left-1/2 flex h-full flex-col items-center justify-between"
              key={arm.angle}
              style={{
                width: tileWidth,
                transform: `translate(-50%, -50%) rotate(${arm.angle}deg)`,
              }}
            >
              <Tile height={tileHeight} image={arm.front} width={tileWidth} />
              <div className="rotate-180">
                <Tile height={tileHeight} image={arm.back} width={tileWidth} />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
