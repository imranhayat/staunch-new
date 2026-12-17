import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';

export type IconPopProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'href'> & {
  href: string;
  /** The glyph. Wrapped in a span that pops and tilts. */
  children: ReactNode;
};

/**
 * Round icon link (catalog name: icon-pop). On hover or focus it lifts and fills white, the glyph turns the
 * site social colour, pops and tilts; pressing squeezes it. Size, border and base colours come from `className`.
 */
export function IconPop({ children, className, href, ...props }: IconPopProps) {
  return (
    <Link {...props} className={cn('fx-social', className)} to={href}>
      <span className="inline-flex">{children}</span>
    </Link>
  );
}
