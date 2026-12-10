import { cn } from '@/shared/lib/utils';

import { barClass, barSegmentClass, barStateClass } from './constants';
import type { TimelineBarProps } from './types';

/** Proportional journey bar: one segment per stage, sized by `weight`. Read as a single image. */
export function TimelineBar({ className, segments, ...props }: TimelineBarProps) {
  return (
    <div className={cn(barClass, className)} data-slot="timeline-bar" role="img" {...props}>
      {segments.map((segment) => (
        <span
          className={cn(barSegmentClass, barStateClass[segment.state])}
          data-slot="timeline-bar-segment"
          data-state={segment.state}
          key={segment.label}
          style={{ flexGrow: segment.weight }}
          title={segment.label}
        />
      ))}
    </div>
  );
}
