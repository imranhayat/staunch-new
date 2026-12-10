import { useEffect, useState } from 'react';

import { EXIT_MS } from './constants';
import { prefersReducedMotion } from './utils';

/**
 * Keeps a component mounted while its exit animation plays. Render while `present` is true and put `state`
 * on the element as `data-state`: motion.css animates `open` in and `closed` out.
 */
export function usePresence(open: boolean, exitMs: number = EXIT_MS) {
  const [present, setPresent] = useState(open);

  if (open && !present) {
    setPresent(true);
  }

  useEffect(() => {
    if (open) {
      return;
    }

    const timeout = window.setTimeout(() => setPresent(false), prefersReducedMotion() ? 0 : exitMs);

    return () => window.clearTimeout(timeout);
  }, [open, exitMs]);

  return { present: present || open, state: open ? ('open' as const) : ('closed' as const) };
}
