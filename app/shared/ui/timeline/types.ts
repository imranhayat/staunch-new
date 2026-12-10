import type { ComponentProps, ReactNode } from 'react';

export const TIMELINE_VARIANTS = ['steps', 'rows'] as const;

export const TIMELINE_STATES = ['done', 'current', 'upcoming'] as const;

export const TIMELINE_TONES = ['neutral', 'brand', 'warning', 'danger'] as const;

export const TIMELINE_BAR_STATES = ['done', 'current', 'waiting'] as const;

export type TimelineVariant = (typeof TIMELINE_VARIANTS)[number];

export type TimelineState = (typeof TIMELINE_STATES)[number];

export type TimelineTone = (typeof TIMELINE_TONES)[number];

export type TimelineBarState = (typeof TIMELINE_BAR_STATES)[number];

export interface TimelineProps extends ComponentProps<'ol'> {
  /** `steps` is the approval progress list (small dots, connector between them); `rows` is the nested case list (icon markers, tinted rows). */
  variant?: TimelineVariant;
}

export interface TimelineItemProps extends Omit<ComponentProps<'li'>, 'title'> {
  /** Buttons or tags at the end of the row (`rows` variant). */
  actions?: ReactNode;
  /** A nested `Timeline`, shown under the title and meta. */
  children?: ReactNode;
  /** Replaces the default marker (`rows` variant: an icon; `steps`: the dot content). */
  marker?: ReactNode;
  /** Second line: a date, a person, a wait time. */
  meta?: ReactNode;
  state?: TimelineState;
  /** Spoken in front of the title, so the state is not colour only. Defaults to Completed, Current, Upcoming. */
  stateLabel?: string;
  title: ReactNode;
  /** Tints the row and the marker (`rows` variant). */
  tone?: TimelineTone;
}

export interface TimelineBarSegment {
  /** Spoken and shown as the native tooltip, for example the provider's name. */
  label: string;
  state: TimelineBarState;
  /** Relative length of the segment. */
  weight: number;
}

export interface TimelineBarProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Accessible name for the whole bar; read as one image, so summarise every segment. */
  'aria-label': string;
  segments: TimelineBarSegment[];
}
