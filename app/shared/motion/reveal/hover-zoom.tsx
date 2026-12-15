import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

export type HoverZoomProps = HTMLAttributes<HTMLDivElement> & {
  /** The image (or video) to zoom. Give it `size-full object-cover`. */
  children: ReactNode;
};

/**
 * Wrapper that zooms its image about 8.7% on hover or focus over 0.8s (catalog name: hover-zoom), clipped to the
 * wrapper's corners. Set the radius and size through `className`. The overlay of every zoom item shares one easing.
 */
export function HoverZoom({ children, className, ...props }: HoverZoomProps) {
  return (
    <div
      {...props}
      className={cn(
        'overflow-hidden [&_img]:transition-transform [&_img]:duration-[800ms] [&_img]:ease-[cubic-bezier(0.22,1,0.36,1)] [&_video]:transition-transform [&_video]:duration-[800ms] [&_video]:ease-[cubic-bezier(0.22,1,0.36,1)] hover:[&_img]:scale-[1.087] hover:[&_video]:scale-[1.087] focus-within:[&_img]:scale-[1.087]',
        className,
      )}
    >
      {children}
    </div>
  );
}
