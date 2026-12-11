import type { Transition } from 'motion/react';

/** The easing the rolling text and menu animations share (fast start, soft landing). */
export const ROLL_EASE = [0.82, 0.08, 0.29, 1] as const;

/** Spring used by in-view reveals and tile settles. */
export const SOFT_SPRING: Transition = { type: 'spring', stiffness: 260, damping: 28 };

/** Spring for slide and scale swaps in slideshows. */
export const SLIDE_SPRING: Transition = { type: 'spring', stiffness: 200, damping: 40 };

/** Easing for the fan carousel and similar hover-driven layouts. */
export const FAN_EASE = [0.2, 0.8, 0.2, 1] as const;
