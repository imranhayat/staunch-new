import { motion, useScroll, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

export type ScrollRevealFrom = 'rise' | 'right';

export type ScrollRevealProps = {
  children?: ReactNode;
  className?: string;
  /** `rise` comes up from below, `right` slides in from the right. */
  from?: ScrollRevealFrom;
  /** Travel in px. */
  distance?: number;
  /**
   * Share of the element that has to be inside the viewport, bottom edge up, at the start and the end of the reveal.
   * `[0, 0.65]` starts as the element's top edge enters and ends when 65% of it is in view.
   */
  range?: readonly [number, number];
};

const DISTANCE: Record<ScrollRevealFrom, number> = { rise: 44, right: 70 };

/**
 * Scroll-linked entrance (catalog name: scroll-reveal): opacity and offset follow how far the element has entered the
 * viewport, so it can be scrubbed both ways. Static end state under reduced motion.
 */
export function ScrollReveal({
  children,
  className,
  distance,
  from = 'rise',
  range = [0, 0.65],
}: ScrollRevealProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`${range[0]} end`, `${range[1]} end`],
  });
  const travel = distance ?? DISTANCE[from];
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const offset = useTransform(scrollYProgress, [0, 1], [travel, 0]);
  const x = useTransform(offset, (value) => (from === 'right' ? value : 0));
  const y = useTransform(offset, (value) => (from === 'rise' ? value : 0));

  if (reduced) {
    return (
      <div className={className} ref={ref}>
        {children}
      </div>
    );
  }

  return (
    <motion.div className={className} ref={ref} style={{ opacity, x, y }}>
      {children}
    </motion.div>
  );
}
