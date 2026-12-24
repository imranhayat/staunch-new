import { type RefObject, useEffect, useState } from 'react';

import { useReplayCycle } from './use-replay-cycle';

/** When each step starts, in ms from the start of a cycle, and how long the whole cycle lasts. */
const STEP_STARTS = [0, 700, 2100, 3300, 4700] as const;
const RESET_AT = 7600;
const CYCLE_MS = 8100;

export const LAST_STEP = STEP_STARTS.length;

/**
 * The order flow's step (1 to 5): the first line fills, the second tile lights, the second line fills, the
 * third tile lights, the result holds, then everything resets and the loop repeats. It rests on the first
 * step while off screen or while the card is open, and on the last step under reduced motion.
 */
export function useOrderFlowStep(ref: RefObject<Element | null>) {
  const { active, reduced } = useReplayCycle(ref);
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (!active) return;
    const timers: number[] = [];
    const run = () => {
      // The timers of the cycle that just ended have all fired; drop them so the list stays one cycle long.
      timers.length = 0;
      STEP_STARTS.forEach((start, index) => {
        timers.push(window.setTimeout(() => setStep(index + 1), start));
      });
      timers.push(window.setTimeout(() => setStep(1), RESET_AT));
      timers.push(window.setTimeout(run, CYCLE_MS));
    };
    run();

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      setStep(1);
    };
  }, [active]);

  return reduced ? LAST_STEP : step;
}
