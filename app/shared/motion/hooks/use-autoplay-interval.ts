import { type RefObject, useEffect, useState } from 'react';

import { useStableCallback } from '@/shared/lib/use-latest-ref';
import { useReducedMotion } from '@/shared/ui/motion';

export type UseAutoplayIntervalOptions = {
  /** Milliseconds between ticks while playing. */
  intervalMs: number;
  /** Wait this long after the page has loaded before the first tick. */
  startDelayMs?: number;
  /** When set, only ticks while this element is intersecting. */
  rootRef?: RefObject<Element | null>;
  rootMargin?: string;
  /** When false the start delay stays unarmed (e.g. wait for the first image to decode). */
  enabled?: boolean;
};

/**
 * Interval that waits a start delay after load, pauses off-screen and when the tab is hidden,
 * and never runs under reduced motion. Catalog name: use-autoplay-interval.
 */
export function useAutoplayInterval(
  onTick: () => void,
  {
    intervalMs,
    startDelayMs = 2500,
    rootRef,
    rootMargin = '0px',
    enabled = true,
  }: UseAutoplayIntervalOptions,
) {
  const reduced = useReducedMotion();
  const [allowed, setAllowed] = useState(false);
  const tick = useStableCallback(onTick);
  const armed = enabled && !reduced;

  useEffect(() => {
    if (!armed) {
      return;
    }

    let delayId: ReturnType<typeof setTimeout> | undefined;
    const arm = () => {
      delayId = setTimeout(() => setAllowed(true), startDelayMs);
    };

    if (document.readyState === 'complete') {
      arm();
    } else {
      window.addEventListener('load', arm, { once: true });
    }

    return () => {
      window.removeEventListener('load', arm);
      clearTimeout(delayId);
    };
  }, [startDelayMs, armed]);

  useEffect(() => {
    if (!allowed || !armed) {
      return;
    }

    let inView = !rootRef;
    let visible = document.visibilityState !== 'hidden';
    let timer: ReturnType<typeof setInterval> | undefined;
    let observer: IntersectionObserver | undefined;
    let rafId = 0;

    const sync = () => {
      const shouldRun = inView && visible;
      if (shouldRun && timer === undefined) {
        timer = setInterval(tick, intervalMs);
      } else if (!shouldRun && timer !== undefined) {
        clearInterval(timer);
        timer = undefined;
      }
    };

    const onVisibility = () => {
      visible = document.visibilityState !== 'hidden';
      sync();
    };

    document.addEventListener('visibilitychange', onVisibility);

    const observe = (el: Element) => {
      if (typeof IntersectionObserver === 'undefined') {
        inView = true;
        sync();
        return;
      }
      observer = new IntersectionObserver(
        ([entry]) => {
          inView = Boolean(entry?.isIntersecting);
          sync();
        },
        { rootMargin, threshold: 0 },
      );
      observer.observe(el);
    };

    if (rootRef) {
      const tryAttach = () => {
        const el = rootRef.current;
        if (el) {
          observe(el);
          return;
        }
        // The ref can be unset for a frame after `allowed` flips true.
        rafId = requestAnimationFrame(tryAttach);
      };
      tryAttach();
    } else {
      sync();
    }

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      observer?.disconnect();
      cancelAnimationFrame(rafId);
      clearInterval(timer);
    };
  }, [allowed, armed, intervalMs, tick, rootRef, rootMargin]);
}
