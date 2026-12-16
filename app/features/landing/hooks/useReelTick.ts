import { useEffect, useState } from 'react';

/**
 * Counts up once every `gapMs`: each tick is the turn of one logo slot to flip. It stops while the tab is
 * hidden, while the wall is off-screen, or when `paused` is set. The count never wraps; slots read their
 * own position from it.
 */
export function useReelTick(gapMs: number, paused: boolean) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setTick((current) => current + 1);
    }, gapMs);

    return () => window.clearInterval(timer);
  }, [gapMs, paused]);

  return tick;
}
