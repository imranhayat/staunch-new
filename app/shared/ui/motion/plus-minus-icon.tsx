import { motion } from 'motion/react';

import { cn } from '@/shared/lib/utils';

import { useReducedMotion } from './use-reduced-motion';

export type PlusMinusIconProps = {
  /** Open turns the plus into a minus. */
  open: boolean;
  className?: string;
  /** Bar thickness in a 24-unit box (2.4 is about 2px at 20px, 4 is about 2px at 12px). */
  thickness?: number;
};

/**
 * Plus whose vertical bar rotates onto the horizontal one to make a minus, drawn in currentColor (catalog name: height-collapse, PlusMinusIcon export).
 * Pairs with HeightCollapse in accordion triggers.
 */
export function PlusMinusIcon({ className, open, thickness = 2.4 }: PlusMinusIconProps) {
  const reduced = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      className={cn('size-5 shrink-0', className)}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <rect height={thickness} width="24" x="0" y={(24 - thickness) / 2} />
      <motion.rect
        animate={{ rotate: open ? 90 : 0 }}
        height="24"
        initial={false}
        transition={reduced ? { duration: 0 } : { duration: 0.2, ease: 'easeOut' }}
        width={thickness}
        x={(24 - thickness) / 2}
        y="0"
      />
    </svg>
  );
}
