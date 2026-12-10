import type { ComponentProps } from 'react';

/** Oldest to newest history of one thing (appointments): came, missed, still ahead, nothing recorded. */
export const STATUS_DOT_STATES = ['attended', 'missed', 'upcoming', 'empty'] as const;

/** Dot diameter: `xs` 8, `sm` 10, `md` 12, `lg` 16. */
export const STATUS_DOT_SIZES = ['xs', 'sm', 'md', 'lg'] as const;

export type StatusDotState = (typeof STATUS_DOT_STATES)[number];

export type StatusDotSize = (typeof STATUS_DOT_SIZES)[number];

export interface StatusDotsProps extends Omit<ComponentProps<'span'>, 'children' | 'role'> {
  /** Spoken summary of the whole strip, for example "Last 10 appointments, oldest to newest. 8 attended, 0 missed, 2 upcoming." Colour alone never carries the state, so pair it with the same words on screen. */
  label: string;
  /** `lg` is 16 with an 8 gap, the other sizes use a 4 gap. */
  size?: StatusDotSize;
  /** One dot per entry, in the order given. */
  states: readonly StatusDotState[];
  /** Lets a long strip wrap onto more lines. On by default. */
  wrap?: boolean;
}
