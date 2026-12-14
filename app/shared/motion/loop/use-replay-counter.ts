import { useInView } from 'motion/react';
import { type RefObject, useEffect, useState } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

export type ReplayCounterOptions = {
  /** Seconds between replays while the element stays on screen. */
  every?: number;
  /** Share of the element that must be visible to start (same meaning as `CountUp`'s `amount`). */
  amount?: number;
};

/**
 * Shared play counter for animations that should start together and replay in step with a `CountUp`
 * (catalog name: use-replay-counter). Returns 0 until `ref` is first on screen, then 1, and one more every
 * `every` seconds while it stays visible; leaving the screen stops the timer and coming back plays again at once.
 * Use the value as a React `key` to restart children. Under reduced motion it stays 0, so callers show the end state.
 */
export function useReplayCounter(
  ref: RefObject<Element | null>,
  { amount = 0.6, every = 7 }: ReplayCounterOptions = {},
) {
  const reduced = useReducedMotion();
  const inView = useInView(ref, { amount });
  const [count, setCount] = useState(0);
  const [wasActive, setWasActive] = useState(false);
  const active = inView && !reduced;

  // Counting up on entry is derived during render, so the first play lands in the same commit as the entry.
  if (active !== wasActive) {
    setWasActive(active);
    if (active) setCount((value) => value + 1);
  }

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => setCount((value) => value + 1), every * 1000);
    return () => window.clearInterval(timer);
  }, [active, every]);

  return count;
}
