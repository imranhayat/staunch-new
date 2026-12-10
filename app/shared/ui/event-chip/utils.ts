import { defaultTimeClass, defaultTitleClass } from './constants';
import type { EventChipProps } from './types';

/** Classes the host calendar passes win outright; the defaults only fill a missing one. */
export function getEventChipClassNames({
  timeClass,
  titleClass,
}: Pick<EventChipProps, 'timeClass' | 'titleClass'>) {
  return {
    time: timeClass ?? defaultTimeClass,
    title: titleClass ?? defaultTitleClass,
  };
}
