import { TimelineContext } from './timeline-context';
import type { TimelineProps } from './types';
import { getTimelineClassName } from './utils';

export function Timeline({ className, variant = 'steps', ...props }: TimelineProps) {
  return (
    <TimelineContext.Provider value={variant}>
      <ol
        className={getTimelineClassName(variant, className)}
        data-slot="timeline"
        data-variant={variant}
        {...props}
      />
    </TimelineContext.Provider>
  );
}
