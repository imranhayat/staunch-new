import { cn } from '@/shared/lib/utils';

import {
  idleMarkerClass,
  itemClass,
  listClass,
  rowsMarkerClass,
  rowsMarkerStateClass,
  rowsMarkerTintedClass,
  rowsMarkerToneClass,
  rowToneClass,
  stepsMarkerClass,
  stepsMarkerStateClass,
} from './constants';
import type { TimelineState, TimelineTone, TimelineVariant } from './types';

export const DEFAULT_STATE_LABELS: Record<TimelineState, string> = {
  done: 'Completed',
  current: 'Current',
  upcoming: 'Upcoming',
};

export function getTimelineClassName(variant: TimelineVariant, className?: string) {
  return cn(listClass[variant], className);
}

export function getTimelineItemClassName({
  className,
  tone,
  variant,
}: {
  className?: string;
  tone: TimelineTone;
  variant: TimelineVariant;
}) {
  return cn(itemClass[variant], variant === 'rows' && rowToneClass[tone], className);
}

export function getTimelineMarkerClassName({
  hasMarker,
  state,
  tone,
  variant,
}: {
  hasMarker: boolean;
  state: TimelineState;
  tone: TimelineTone;
  variant: TimelineVariant;
}) {
  if (variant === 'steps') {
    return cn(stepsMarkerClass, stepsMarkerStateClass[state]);
  }

  return cn(
    rowsMarkerClass,
    tone !== 'neutral' && rowsMarkerTintedClass,
    state === 'current' ? rowsMarkerToneClass[tone] : rowsMarkerStateClass[state],
    state === 'upcoming' && !hasMarker && idleMarkerClass,
  );
}
