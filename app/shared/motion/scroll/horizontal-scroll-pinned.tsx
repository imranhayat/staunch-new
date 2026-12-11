import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

import { cn } from '@/shared/lib/utils';

import type { HorizontalScrollProps } from './horizontal-scroll';
import { useHorizontalMetrics } from './use-horizontal-metrics';

type PinnedProps = Required<
  Pick<
    HorizontalScrollProps,
    | 'children'
    | 'gapPx'
    | 'topOffsetClassName'
    | 'panelClassName'
    | 'scrollSpeedVh'
    | 'scrollPadding'
  >
> &
  Pick<HorizontalScrollProps, 'header' | 'className' | 'trackClassName' | 'id'>;

/**
 * The scroll-linked layout: a tall section whose sticky panel holds the track. Falls back to a plain
 * row (no pin, no extra height) when the track fits its container.
 */
export function HorizontalScrollPinned({
  children,
  header,
  className,
  panelClassName,
  trackClassName,
  gapPx,
  topOffsetClassName,
  scrollSpeedVh,
  scrollPadding,
  id,
}: PinnedProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const metrics = useHorizontalMetrics(containerRef, trackRef, {
    scrollSpeedVh,
    startVh: scrollPadding.startVh ?? 8,
    endVh: scrollPadding.endVh ?? 0,
  });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });

  const x = useTransform(scrollYProgress, (progress) => {
    const { maxTranslateX, startProgress, endProgress } = metrics;

    if (maxTranslateX === 0 || progress <= startProgress) {
      return 0;
    }

    const travelled = Math.min(1, (progress - startProgress) / (endProgress - startProgress));

    return -travelled * maxTranslateX;
  });

  const pinned = metrics.maxTranslateX > 0;

  return (
    <section
      className={cn('relative overflow-x-clip', className)}
      id={id}
      ref={sectionRef}
      style={pinned ? { height: `${metrics.sectionHeightVh}vh` } : undefined}
    >
      <div
        className={cn(
          'flex flex-col gap-6 md:gap-10',
          pinned
            ? cn('sticky overflow-hidden md:h-screen md:justify-center', topOffsetClassName)
            : 'justify-center md:overflow-hidden',
          panelClassName,
        )}
      >
        {header}
        <div
          className={cn(
            'flex min-h-0 shrink-0 items-center overflow-hidden',
            pinned ? 'justify-start' : 'justify-center',
          )}
          ref={containerRef}
        >
          <motion.ul
            className={cn('flex w-max will-change-transform', trackClassName)}
            ref={trackRef}
            style={{ x, gap: gapPx }}
          >
            {children}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
