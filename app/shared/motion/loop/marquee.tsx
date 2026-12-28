import { motion, useMotionValue } from 'motion/react';
import { type CSSProperties, type ReactNode, useLayoutEffect, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { MarqueePauseButton } from './marquee-pause-button';
import { useLoopActive } from './use-loop-active';
import { useLoopingValue } from './use-looping-value';

export interface MarqueeProps {
  /** The items of one segment, as `<li>` elements. */
  children: ReactNode;
  /** Seconds for one full loop of a single segment. Lower is faster. */
  durationSeconds?: number;
  /** Gap between items, in px. */
  gapPx?: number;
  /** Scroll left to right instead of right to left. */
  reverse?: boolean;
  /** Freeze while the pointer is over the marquee. */
  pauseOnHover?: boolean;
  /** Fade the left and right edges (default). Turn off for full-bleed strips. */
  fade?: boolean;
  /** Keep the Pause / Play button for keyboard users (default). It is hidden until focused; pointer users pause with `pauseOnHover`. */
  pausable?: boolean;
  className?: string;
  /** Extra classes for the clipping frame, e.g. vertical padding so item shadows are not cut off. */
  viewportClassName?: string;
}

const EDGE_MASK =
  'mask-[linear-gradient(to_right,transparent_0%,black_12.5%,black_87.5%,transparent_100%)]';

/**
 * Infinite horizontal ticker with faded edges (catalog name: `marquee`).
 * Measures one segment, repeats it to fill the width, and slides by exactly that width so the loop
 * has no seam. Pauses off-screen, in a hidden tab and (optionally) on hover; static under reduced motion.
 */
export function Marquee({
  children,
  durationSeconds = 40,
  gapPx = 12,
  reverse = false,
  pauseOnHover = false,
  fade = true,
  pausable = true,
  className,
  viewportClassName,
}: MarqueeProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const sizerRef = useRef<HTMLUListElement>(null);
  const [copies, setCopies] = useState(2);
  const [segmentWidth, setSegmentWidth] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false);
  const x = useMotionValue(0);
  const loopActive = useLoopActive(containerRef);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const sizer = sizerRef.current;

    if (!container || !sizer) {
      return;
    }

    function measure() {
      if (!container || !sizer) {
        return;
      }

      // scrollWidth includes the right padding, so the seam matches the gap between items.
      const segment = sizer.scrollWidth;
      const containerWidth = container.clientWidth;

      if (segment <= 0 || containerWidth <= 0) {
        return;
      }

      setSegmentWidth(segment);
      setCopies(Math.max(2, Math.ceil(containerWidth / segment) + 1));
    }

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(sizer);

    return () => observer.disconnect();
  }, []);

  useLoopingValue(x, {
    from: reverse ? -segmentWidth : 0,
    to: reverse ? 0 : -segmentWidth,
    durationSeconds,
    enabled: !reducedMotion && segmentWidth > 0,
    active: loopActive && !stopped && !(pauseOnHover && hovered),
  });

  const listStyle: CSSProperties = { gap: gapPx, paddingRight: gapPx };
  const renderedCopies = reducedMotion ? 1 : copies;

  return (
    <div className={cn('relative w-full max-w-full min-w-0', className)}>
      <div
        className={cn(
          'relative w-full max-w-full min-w-0 overflow-hidden',
          fade && EDGE_MASK,
          viewportClassName,
        )}
        onPointerEnter={pauseOnHover ? () => setHovered(true) : undefined}
        onPointerLeave={pauseOnHover ? () => setHovered(false) : undefined}
        ref={containerRef}
      >
        {/* In-flow sizer: gives the container its height and the segment width, never widens the page. */}
        <ul
          aria-hidden="true"
          className="invisible flex w-max list-none items-center"
          ref={sizerRef}
          style={listStyle}
        >
          {children}
        </ul>

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 flex h-full w-max items-center"
            style={{ x }}
          >
            {Array.from({ length: renderedCopies }, (_, copy) => (
              // Copies never reorder, so the index is a stable key. Only the first copy is read by screen readers.
              <ul
                aria-hidden={copy > 0 ? true : undefined}
                className="flex shrink-0 list-none items-center"
                key={copy}
                style={listStyle}
              >
                {children}
              </ul>
            ))}
          </motion.div>
        </div>
      </div>
      {pausable && !reducedMotion ? (
        <MarqueePauseButton
          className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:right-2 focus-visible:bottom-2 focus-visible:z-10 [--_bd:transparent] [--_bg:var(--color-black-a60)] [--_fg:var(--color-white)]"
          onToggle={() => setStopped((value) => !value)}
          paused={stopped}
        />
      ) : null}
    </div>
  );
}
