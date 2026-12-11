import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { HorizontalScrollPinned } from './horizontal-scroll-pinned';

export interface HorizontalScrollPadding {
  /** Scroll in vh before the track starts moving. Default 8. */
  startVh?: number;
  /** Scroll in vh after the track stops, before the section unpins. Default 0. */
  endVh?: number;
}

export interface HorizontalScrollProps {
  /** The track items, as `<li>` elements. */
  children: ReactNode;
  /** Optional content above the track (a heading). It pins together with the track. */
  header?: ReactNode;
  /** Classes for the `<section>`. */
  className?: string;
  /** Classes for the sticky panel (padding). Default 'px-6 pt-6 pb-8 md:px-16 md:pt-12 md:pb-8'. */
  panelClassName?: string;
  /** Classes for the track `<ul>`. */
  trackClassName?: string;
  /** Gap between items in px. */
  gapPx?: number;
  /** Sticky offset classes, e.g. 'top-0' or 'top-[var(--nav-height)]'. */
  topOffsetClassName?: string;
  /** Dead scroll before and after the horizontal travel. */
  scrollPadding?: HorizontalScrollPadding;
  /** Vertical scroll in vh spent per 100px of horizontal travel. Higher is slower. Default 16. */
  scrollSpeedVh?: number;
  id?: string;
}

const DEFAULT_PANEL = 'px-6 pt-6 pb-8 md:px-16 md:pt-12 md:pb-8';

/**
 * Pinned section where vertical scroll drives a horizontal track (catalog name: `horizontal-scroll`).
 * Measures track vs container to size the scroll runway; a plain row when everything fits. Under
 * reduced motion there is no pin: the track is a native horizontally scrollable row.
 */
export function HorizontalScroll({
  children,
  header,
  className,
  panelClassName = DEFAULT_PANEL,
  trackClassName,
  gapPx = 20,
  topOffsetClassName = 'top-0',
  scrollPadding = {},
  scrollSpeedVh = 16,
  id,
}: HorizontalScrollProps) {
  const reducedMotion = useReducedMotion();

  if (!reducedMotion) {
    return (
      <HorizontalScrollPinned
        className={className}
        gapPx={gapPx}
        header={header}
        id={id}
        panelClassName={panelClassName}
        scrollPadding={scrollPadding}
        scrollSpeedVh={scrollSpeedVh}
        topOffsetClassName={topOffsetClassName}
        trackClassName={trackClassName}
      >
        {children}
      </HorizontalScrollPinned>
    );
  }

  return (
    <section className={cn('relative', className)} id={id}>
      <div className={cn('flex flex-col gap-6 md:gap-10', panelClassName)}>
        {header}
        {/* A scrollable region must be focusable so keyboard users can pan it. */}
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <div className="overflow-x-auto" tabIndex={0}>
          <ul className={cn('flex w-max', trackClassName)} style={{ gap: gapPx }}>
            {children}
          </ul>
        </div>
      </div>
    </section>
  );
}
