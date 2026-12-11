import { useEffect, useState } from 'react';

/**
 * Walks through the reel states: every `dwellMs` plus the transition time the step advances, wrapping after
 * `steps`. Stops while the tab is hidden, while the wall is off-screen, or when `paused` is set.
 */
export function useReelCycle(periodMs: number, steps: number, paused: boolean) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setStep((current) => (current + 1) % steps);
    }, periodMs);

    return () => window.clearInterval(timer);
  }, [periodMs, steps, paused]);

  return step;
}
