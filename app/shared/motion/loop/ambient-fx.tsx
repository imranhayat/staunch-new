import type { ElementType, HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

export type BorderLightProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  children?: ReactNode;
};

/**
 * Container whose border carries a light that keeps running around it, one lap every 5 seconds
 * (catalog name: border-light). Corner radius is inherited, so set it with `className`. Static under reduced motion.
 */
export function BorderLight({
  as: Component = 'div',
  children,
  className,
  ...props
}: BorderLightProps) {
  return (
    <Component {...props} className={cn('fx-border-run', className)}>
      {children}
    </Component>
  );
}

type LayerProps = { className?: string };

/**
 * Slow zoom-and-pan on a background image (catalog name: drift). Put the image inside; it alternates
 * between two framings every 18 seconds. Give it the size of its parent through `className`.
 */
export function Drift({ children, className }: LayerProps & { children?: ReactNode }) {
  return <div className={cn('fx-drift', className)}>{children}</div>;
}

/**
 * Soft light that passes over the layer beneath it every 7 seconds (catalog name: sheen). Decorative and
 * click-through; stretch it over the target with `className` (e.g. `absolute inset-0`).
 */
export function Sheen({ className }: LayerProps) {
  return <div aria-hidden className={cn('fx-sheen pointer-events-none', className)} />;
}
