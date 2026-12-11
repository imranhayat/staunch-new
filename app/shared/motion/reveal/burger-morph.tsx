import { motion } from 'motion/react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

export type BurgerMorphProps = {
  /** Open turns the three bars into an X. */
  open: boolean;
  /** Set the size and the colour (bars use `bg-current`). */
  className?: string;
};

const BAR = 'absolute left-0 h-0.5 w-full rounded-full bg-current';

/**
 * Three bars that morph into an X in 0.2s (catalog name: burger-morph).
 * Decorative: put the label and `aria-expanded` on the button around it. Instant under reduced motion.
 */
export function BurgerMorph({ className, open }: BurgerMorphProps) {
  const reduced = useReducedMotion();
  const transition = { duration: reduced ? 0 : 0.2 };

  return (
    <span aria-hidden="true" className={cn('relative block h-3.5 w-5', className)}>
      <motion.span
        animate={open ? { top: 6, rotate: 45 } : { top: 0, rotate: 0 }}
        className={BAR}
        initial={false}
        transition={transition}
      />
      <motion.span
        animate={{ opacity: open ? 0 : 1 }}
        className={cn(BAR, 'top-1.5')}
        initial={false}
        transition={transition}
      />
      <motion.span
        animate={open ? { top: 6, rotate: -45 } : { top: 12, rotate: 0 }}
        className={BAR}
        initial={false}
        transition={transition}
      />
    </span>
  );
}
