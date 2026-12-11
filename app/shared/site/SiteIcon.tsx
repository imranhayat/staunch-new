import type { CSSProperties } from 'react';

import { cn } from '@/shared/lib/utils';

import type { SiteAsset } from './logos';

interface SiteIconProps {
  className?: string;
  icon: SiteAsset;
}

/**
 * Paints a static SVG file in `currentColor` through a mask. The file stays cached and out of the
 * JS bundle, and the colour follows the text colour, so hover and disabled states just work.
 * Renders at the file's own size unless `className` sets one.
 */
export function SiteIcon({ className, icon }: SiteIconProps) {
  const mask = `url(${icon.src}) center / contain no-repeat`;
  const style: CSSProperties = {
    height: icon.height,
    mask,
    WebkitMask: mask,
    width: icon.width,
  };

  return (
    <span aria-hidden className={cn('inline-block shrink-0 bg-current', className)} style={style} />
  );
}
