import { AnimatePresence, motion } from 'motion/react';
import type { ComponentProps, ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

import { useReducedMotion } from './use-reduced-motion';

export type HeightCollapseProps = Pick<
  ComponentProps<'div'>,
  'aria-label' | 'aria-labelledby' | 'id' | 'role'
> & {
  /** Shows the panel. Height and opacity animate between 0 and auto. */
  open: boolean;
  children: ReactNode;
  /** The panel clips its content, so put padding on the children, not here. */
  className?: string;
};

/**
 * Panel whose height and opacity animate between 0 and auto for accordions and disclosures (catalog name: height-collapse).
 * Switches instantly under reduced motion.
 */
export function HeightCollapse({ children, className, open, ...aria }: HeightCollapseProps) {
  const reduced = useReducedMotion();
  const transition = reduced ? { duration: 0 } : { duration: 0.3, ease: 'easeOut' as const };

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          {...aria}
          animate={{ height: 'auto', opacity: 1 }}
          className={cn('overflow-hidden', className)}
          exit={{ height: 0, opacity: 0 }}
          initial={{ height: 0, opacity: 0 }}
          transition={transition}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
