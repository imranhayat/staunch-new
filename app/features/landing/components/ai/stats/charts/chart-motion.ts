import { useSyncExternalStore } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

/** Same curve and length as the figure count-up so the numbers and charts land together. */
export const DRAW_SECONDS = 1.6;
export const DRAW_EASE = [0.22, 1, 0.36, 1] as const;

export interface ChartProps {
  /** `useReplayCounter` value: 0 before the card is first seen, then one more per replay. */
  cycle: number;
  /** Seconds to wait before drawing (the card's stagger). */
  delay?: number;
  /** Text alternative for the drawing. */
  label: string;
}

const subscribe = () => () => {};

/** False on the server and during hydration, true in the browser afterwards. */
function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

/**
 * The server renders every chart in its end state, so it reads without JavaScript. Once the page is live the
 * chart empties until the card is first seen, then redraws on every cycle. Under reduced motion it keeps the
 * end state.
 */
export function useChartPlay(cycle: number) {
  const reduced = useReducedMotion();
  const hydrated = useHydrated();

  return { animated: hydrated && !reduced, show: !hydrated || reduced || cycle > 0 };
}

export const POP_ORIGIN = { transformBox: 'fill-box', transformOrigin: 'center' } as const;
