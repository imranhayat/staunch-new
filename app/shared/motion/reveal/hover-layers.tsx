import type { ElementType, ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

type LayerProps = {
  children?: ReactNode;
  as?: ElementType;
  className?: string;
};

/**
 * Blur that wipes down over a card on hover or focus (catalog name: blur-sweep). Render it as a direct child of an
 * element with the `group` class and give it the blur through `className` (e.g. `backdrop-blur-site-hover`);
 * a mask sweeps from top to bottom with a soft edge.
 */
export function BlurSweep({ as: Component = 'div', children, className }: LayerProps) {
  return (
    <Component aria-hidden className={cn('fx-blur-sweep', className)}>
      {children}
    </Component>
  );
}

export type HoverSlideProps = LayerProps & {
  /** Where the content slides in from. */
  from?: 'top' | 'bottom';
};

/**
 * Content that slides in from above or below and fades in while its `group` ancestor is hovered or has focus
 * inside (catalog name: hover-slide). Hidden at rest; shown straight away under reduced motion only on hover.
 */
export function HoverSlide({
  as: Component = 'div',
  children,
  className,
  from = 'top',
}: HoverSlideProps) {
  return (
    <Component className={cn(from === 'top' ? 'fx-from-top' : 'fx-from-bottom', className)}>
      {children}
    </Component>
  );
}
