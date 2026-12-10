import type { Easing, TargetAndTransition, Transition } from 'motion/react';

export const LOOP_SECONDS = 6;

export interface LoopTrack {
  ease: Easing[];
  times: number[];
  values: number[];
}

export type LoopTracks = Record<string, LoopTrack>;

export interface LoopMotion {
  animate: TargetAndTransition;
  initial: Record<string, number>;
  transition: Transition;
}

const clamp = (times: number[]) => times.map((time) => Math.min(1, +time.toFixed(4)));

export function loopMotion(tracks: LoopTracks): LoopMotion {
  const animate: Record<string, number[]> = {};
  const initial: Record<string, number> = {};
  const transition: Record<string, Transition> = {};

  for (const [property, track] of Object.entries(tracks)) {
    animate[property] = track.values;
    initial[property] = track.values[0] ?? 0;
    transition[property] = {
      duration: LOOP_SECONDS,
      ease: track.ease,
      repeat: Infinity,
      times: clamp(track.times),
    };
  }

  return { animate, initial, transition };
}

const slideEase: Easing[] = ['linear', 'easeInOut', 'linear', 'easeInOut', 'linear'];

/** The three stacked cards enter from below, hold, then leave through the top, one after another. */
export const CARD_TRACKS: LoopTracks[] = [
  {
    opacity: {
      ease: ['easeInOut', 'linear', 'easeInOut', 'linear', 'easeInOut', 'linear'],
      times: [0, 0.05, 0.35, 0.4, 0.9, 0.95, 1],
      values: [0, 1, 1, 0, 0, 1, 1],
    },
    scale: {
      ease: ['easeInOut', 'linear', 'easeInOut', 'linear', 'easeInOut'],
      times: [0, 0.1, 0.3, 0.4, 0.9, 1],
      values: [0.9, 1, 1, 0.9, 0.9, 1],
    },
    y: {
      ease: ['easeInOut', 'linear', 'easeInOut', 'linear', 'linear', 'easeInOut'],
      times: [0, 0.1, 0.3, 0.4, 0.8999, 0.9, 1],
      values: [200, 0, 0, -200, -200, 200, 0],
    },
  },
  {
    opacity: { ease: slideEase, times: [0, 0.3, 0.35, 0.65, 0.7, 1], values: [0, 0, 1, 1, 0, 0] },
    scale: {
      ease: slideEase,
      times: [0, 0.3, 0.4, 0.6, 0.7, 1],
      values: [0.9, 0.9, 1, 1, 0.9, 0.9],
    },
    y: { ease: slideEase, times: [0, 0.3, 0.4, 0.6, 0.7, 1], values: [200, 200, 0, 0, -200, -200] },
  },
  {
    opacity: {
      ease: ['linear', 'easeInOut', 'linear', 'easeInOut'],
      times: [0, 0.6, 0.65, 0.95, 1],
      values: [0, 0, 1, 1, 0],
    },
    scale: {
      ease: ['easeOut', 'easeInOut', 'linear', 'easeInOut'],
      times: [0, 0.6, 0.7, 0.9, 1],
      values: [0.9, 0.9, 1, 1, 0.9],
    },
    y: {
      ease: ['linear', 'easeInOut', 'linear', 'easeInOut'],
      times: [0, 0.6, 0.7, 0.9, 1],
      values: [200, 200, 0, 0, -200],
    },
  },
];

const growEase: Easing[] = ['linear', 'easeOut', 'linear', 'linear', 'linear', 'easeOut', 'linear'];

/** Card 1: each horizontal bar draws left to right, 1.33% of the loop after the previous one. */
export function mvpBarTracks(index: number): LoopTracks {
  const start = 0.1167 + index * 0.01333;
  const values = [0, 0, 1, 1, 0, 0, 1, 1];
  return {
    opacity: {
      ease: growEase,
      times: [0, start, start + 0.025, 0.8999, 0.9, start + 0.8, start + 0.825, 1],
      values,
    },
    scaleX: {
      ease: growEase,
      times: [0, start, start + 0.0667, 0.8999, 0.9, start + 0.8, start + 0.8667, 1],
      values,
    },
  };
}

export const SALES_LINE_TRACK: LoopTrack = {
  ease: ['linear', 'easeInOut', 'linear'],
  times: [0, 0.4167, 0.5667, 1],
  values: [0, 0, 1, 1],
};

/** Card 3: each column rises from below, 1.17% of the loop after the previous one. */
export const PATIENT_BAR_HEIGHTS = [35, 58, 74, 64, 96, 92, 78, 113];

export function patientBarTracks(index: number): LoopTracks {
  const start = 0.7167 + index * 0.01167;
  const offset = PATIENT_BAR_HEIGHTS[index] ?? 0;
  const ease: Easing[] = ['linear', 'easeOut', 'linear'];
  return {
    opacity: { ease, times: [0, start, start + 0.0167, 1], values: [0, 0, 1, 1] },
    scaleY: { ease, times: [0, start, start + 0.0583, 1], values: [0, 0, 1, 1] },
    y: { ease, times: [0, start, start + 0.0583, 1], values: [offset, offset, 0, 0] },
  };
}

export const MVP_BAR_TRACKS = Array.from({ length: 6 }, (_, index) => mvpBarTracks(index));

export const PATIENT_BAR_TRACKS = PATIENT_BAR_HEIGHTS.map((_, index) => patientBarTracks(index));
