import { animate, useInView } from 'motion/react';
import { useEffect, useLayoutEffect, useRef } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

export type CountUpProps = {
  /** Final number. */
  to: number;
  /** Text before the number, e.g. "$". */
  prefix?: string;
  /** Text after the number, e.g. "K" or "M". */
  suffix?: string;
  /** Seconds the count takes. */
  duration?: number;
  /** Seconds to wait once in view. */
  delay?: number;
  /** Share of the element that must be visible to start. */
  amount?: number;
  /** Seconds between replays while it stays in view. Leave out to count only once per visit. */
  repeatEvery?: number;
  className?: string;
};

// useLayoutEffect warns during server rendering; resetting the text only matters in the browser.
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Number that counts up from 0 to its final value each time it scrolls into view, and again every `repeatEvery`
 * seconds while it stays there (catalog name: count-up).
 * The server renders the final value, so it reads correctly without JavaScript; under reduced motion it never counts.
 * Put `tabular-nums` or a mono font on `className` so the width stays steady while counting.
 */
export function CountUp({
  amount = 0.6,
  className,
  delay = 0,
  duration = 1.6,
  prefix = '',
  repeatEvery,
  suffix = '',
  to,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { amount });
  const format = (value: number) => `${prefix}${Math.round(value)}${suffix}`;

  useBrowserLayoutEffect(() => {
    if (!reduced && ref.current && !inView) ref.current.textContent = format(0);
  }, [reduced, inView]);

  useEffect(() => {
    if (!inView || reduced) return;
    let controls: ReturnType<typeof animate> | undefined;
    const play = () => {
      controls?.stop();
      controls = animate(0, to, {
        delay,
        duration,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (value) => {
          if (ref.current) ref.current.textContent = format(value);
        },
      });
    };
    play();
    const timer = repeatEvery ? window.setInterval(play, repeatEvery * 1000) : undefined;
    return () => {
      controls?.stop();
      window.clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- format only reads prefix and suffix
  }, [inView, reduced, to, delay, duration, prefix, suffix, repeatEvery]);

  return (
    <span className={className} ref={ref}>
      {format(to)}
    </span>
  );
}
