import type { ComponentType } from 'react';

/** The props the chip hands to its repeat icon. */
export type EventChipRepeatIconProps = {
  'aria-label': string;
  className: string;
  role: 'img';
};

export type EventChipProps = {
  /** Replaces the default repeat glyph. Receives the label, class and role the chip sets. */
  repeatIcon?: ComponentType<EventChipRepeatIconProps>;
  /** Marks the event as one of a series and names its rule, e.g. "Weekly on Mon". Shown as the icon's name. */
  repeatLabel?: string;
  timeClass?: string;
  timeText?: string;
  title: string;
  titleClass?: string;
};
