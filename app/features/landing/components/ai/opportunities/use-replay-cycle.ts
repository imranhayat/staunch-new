import { useInView } from 'motion/react';
import { type RefObject, useEffect, useState } from 'react';

import { useLoopActive } from '@/shared/motion/loop/use-loop-active';
import { useReducedMotion } from '@/shared/ui/motion';

import { useCardOpen } from './card-open-context';

/**
 * Drives a small animation that plays when its card first scrolls into view and replays every
 * `intervalMs` while the card stays on screen. `cycle` changes on each replay (use it as a key);
 * `play` is false until the first time the card is seen, and always true under reduced motion.
 */
export function useReplayCycle(ref: RefObject<Element | null>, intervalMs?: number) {
  const reduced = useReducedMotion();
  const active = useLoopActive(ref);
  const seen = useInView(ref, { once: true });
  const open = useCardOpen();
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!active || open || reduced || !intervalMs) return;
    const timer = window.setInterval(() => setCycle((value) => value + 1), intervalMs);
    return () => window.clearInterval(timer);
  }, [active, intervalMs, open, reduced]);

  return { active: active && !open && !reduced, cycle, play: reduced || seen, reduced };
}
