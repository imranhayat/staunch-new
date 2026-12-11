import type { AnchorHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

export type IconPopProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
  /** The glyph. Wrapped in a span that pops and tilts. */
  children: ReactNode;
};

/**
 * Round icon link (catalog name: icon-pop). On hover or focus it lifts and fills white, the glyph turns the
 * site social colour, pops and tilts; pressing squeezes it. Size, border and base colours come from `className`.
 */
export function IconPop({ children, className, ...props }: IconPopProps) {
  return (
    <a {...props} className={cn('fx-social', className)}>
      <span className="inline-flex">{children}</span>
    </a>
  );
}
