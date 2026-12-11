import { type MotionValue, useScroll, useTransform } from 'motion/react';
import type { RefObject } from 'react';

export interface StackCardRange {
  /** Scroll progress stops (0 to 1) of the exit. */
  range: number[];
  /** Values at those stops. */
  values: number[];
}

/** How a card looks while the next card travels up to cover it. */
export interface StackCardCovered {
  opacity: StackCardRange;
  scale: StackCardRange;
  rotate: StackCardRange;
}

/** Fade, shrink and tilt while the next card travels up to its sticky top. */
export const COVERED_OUTER: StackCardCovered = {
  opacity: { range: [0, 0.8], values: [1, 0] },
  scale: { range: [0, 0.8], values: [1, 0.3] },
  rotate: { range: [0, 0.8], values: [0, 10] },
};

export interface StackCardExitMotion {
  opacity: MotionValue<number>;
  scale: MotionValue<number>;
  rotate: MotionValue<number>;
}

/**
 * Progress is driven by a zero-height sentinel (never sticky). Driving
 * `useScroll` off the next sticky card freezes progress while it's latched,
 * which breaks the first card's exit when scrolling back up.
 */
export function useStackCardExit(
  exitScrollRef: RefObject<HTMLDivElement | null>,
  isLast: boolean,
  covered: StackCardCovered,
): StackCardExitMotion {
  const { scrollYProgress } = useScroll({
    target: exitScrollRef,
    // Wait until the next card crosses mid-screen before exiting.
    offset: ['start center', 'start start'],
  });

  // The last card has no next card to cover it: hold the resting values.
  const opacity = useTransform(
    scrollYProgress,
    isLast ? [0, 1] : covered.opacity.range,
    isLast ? [1, 1] : covered.opacity.values,
  );
  const scale = useTransform(
    scrollYProgress,
    isLast ? [0, 1] : covered.scale.range,
    isLast ? [1, 1] : covered.scale.values,
  );
  const rotate = useTransform(
    scrollYProgress,
    isLast ? [0, 1] : covered.rotate.range,
    isLast ? [0, 0] : covered.rotate.values,
  );

  return { opacity, scale, rotate };
}
