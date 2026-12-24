import { motion } from 'motion/react';
import { useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { useAutoplayInterval } from '@/shared/motion/hooks';

export type ScreenCycleProps = {
  /** Accessible description of the whole device. */
  alt: string;
  className?: string;
  /** Device bezel with a transparent screen; sets the aspect ratio of the component. */
  frame: { height: number; src: string; width: number };
  /** Milliseconds each screen stays before the next one slides in. */
  intervalMs?: number;
  /** Where the screens sit inside the frame, in percent of its width and height. */
  screenInset?: { height: number; left: number; top: number; width: number };
  /** The pictures shown on the screen, in order. The first one shows before the cycle starts. */
  screens: readonly string[];
  /** Wait this long after the page has loaded before the first change. */
  startDelayMs?: number;
};

const EASE = [0.33, 1, 0.68, 1] as const;
const PHONE_SCREEN = { height: 87.663, left: 19.368, top: 1.887, width: 55.731 } as const;

/**
 * Device mockup whose screen changes by itself (catalog name: screen-cycle): the next picture slides up 2.5% and fades in
 * over 0.3s while the previous one stays underneath, so the screen never flashes. Pauses off-screen and when the tab is
 * hidden, and stays on the first picture under reduced motion.
 */
export function ScreenCycle({
  alt,
  className,
  frame,
  intervalMs = 2300,
  screenInset = PHONE_SCREEN,
  screens,
  startDelayMs = 2000,
}: ScreenCycleProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [{ current, previous }, setState] = useState<{ current: number; previous: number | null }>({
    current: 0,
    previous: null,
  });

  useAutoplayInterval(
    () =>
      setState((state) => ({
        current: (state.current + 1) % screens.length,
        previous: state.current,
      })),
    { intervalMs, rootRef, startDelayMs },
  );

  return (
    <div
      aria-label={alt}
      className={cn('pointer-events-none relative select-none', className)}
      ref={rootRef}
      role="img"
      style={{ aspectRatio: `${frame.width} / ${frame.height}` }}
    >
      <div
        className="absolute"
        style={{
          height: `${screenInset.height}%`,
          left: `${screenInset.left}%`,
          top: `${screenInset.top}%`,
          width: `${screenInset.width}%`,
        }}
      >
        {screens.map((src, index) => {
          const showing = index === current;
          const underneath = index === previous || (index === 0 && !showing);

          return (
            <motion.img
              alt=""
              animate={{
                opacity: showing || underneath ? 1 : 0,
                y: showing || underneath ? '0%' : '2.5%',
              }}
              className="absolute inset-0 size-full"
              decoding="async"
              initial={false}
              key={src}
              loading={index === 0 ? 'eager' : 'lazy'}
              src={src}
              style={{ zIndex: showing ? 3 : underneath ? 2 : 1 }}
              transition={{ duration: showing ? 0.3 : 0, ease: EASE }}
            />
          );
        })}
      </div>
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 z-10 size-full"
        decoding="async"
        height={frame.height}
        loading="lazy"
        src={frame.src}
        width={frame.width}
      />
    </div>
  );
}
