import { createContext, use } from 'react';

import type { TimelineVariant } from './types';

export const TimelineContext = createContext<TimelineVariant>('steps');

export function useTimelineVariant() {
  return use(TimelineContext);
}
