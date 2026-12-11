import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { SOFT_SPRING } from '@/shared/motion/constants';
import { useReducedMotion } from '@/shared/ui/motion';

export type FloatTileProps = {
  children?: ReactNode;
  className?: string;
  /** Settle only the first time it scrolls into view (default: re-trigger every time). */
  once?: boolean;
  /** Share of the tile (0 to 1) that must be in view to settle. */
  amount?: number;
  /** Scale before the tile is in view. */
  restScale?: number;
  /** Scale while hovered. */
  hoverScale?: number;
};

/**
 * Tile that rests slightly small, springs to full size when scrolled into view and lifts on hover. Catalog name: float-tile.
 */
export function FloatTile({
  children,
  className,
  once = false,
  amount = 0.35,
  restScale = 0.9,
  hoverScale = 1.03,
}: FloatTileProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={cn('relative', className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn('relative will-change-transform', className)}
      initial={{ scale: restScale }}
      whileInView={{ scale: 1 }}
      whileHover={{ scale: hoverScale }}
      viewport={{ once, amount }}
      transition={SOFT_SPRING}
    >
      {children}
    </motion.div>
  );
}
