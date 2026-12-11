import { type HTMLMotionProps, motion, useInView } from 'motion/react';
import { type RefObject, useRef } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

export type GrowInState = { opacity: number; scale?: number; scaleY?: number };

export type GrowInProps = Omit<
  HTMLMotionProps<'div'>,
  'animate' | 'initial' | 'transition' | 'whileInView'
> & {
  /** Resting (hidden) pose. */
  from?: GrowInState;
  /** Shown pose. */
  to?: GrowInState;
  /** Seconds. */
  duration?: number;
  /** Share of the element that must be visible to play. */
  amount?: number;
  /** Element whose visibility triggers the animation, when it should not be the layer itself (a scaled layer changes its own visible share). */
  watch?: RefObject<Element | null>;
  /** Play the first time only (default). Off: reverses whenever it leaves the viewport. */
  once?: boolean;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Decorative layer that grows and fades in when scrolled into view (catalog name: grow-in). Set the
 * transform origin with a class (`origin-top`, `origin-bottom-left`) and the poses with `from` / `to`
 * (a glow: scaleY 0.2 to 1; a wash: scale 0.75 to 1.45). Shows the end pose under reduced motion.
 */
export function GrowIn({
  amount = 0.15,
  duration = 1.6,
  from = { opacity: 0, scaleY: 0.2 },
  once = true,
  to = { opacity: 1, scaleY: 1 },
  watch,
  ...props
}: GrowInProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(watch ?? ref, { amount, once });

  return (
    <motion.div
      {...props}
      animate={reduced || inView ? to : from}
      initial={reduced ? to : from}
      ref={ref}
      transition={{ duration: reduced ? 0 : duration, ease: EASE }}
    />
  );
}
