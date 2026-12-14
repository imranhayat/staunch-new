import { motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

interface TickMeterProps {
  active: boolean;
  /** How many ticks (from the left) are lit. */
  filled: number;
  total: number;
}

const TICK_STAGGER_S = 0.025;

/** Row of thin ticks; the lit ones fill left to right when the card scrolls into view and each time it becomes active. */
export function TickMeter({ active, filled, total }: TickMeterProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6, once: true });
  const [cycle, setCycle] = useState(0);
  const wasActive = useRef(active);

  useEffect(() => {
    if (active && !wasActive.current) {
      setCycle((count) => count + 1);
    }
    wasActive.current = active;
  }, [active]);

  const lit = reduced || inView;

  return (
    <div aria-hidden className="flex h-6 justify-between" ref={ref}>
      {Array.from({ length: total }, (_, index) => (
        <span className="relative w-0.5 bg-site-ai-caps-meter-off" key={index}>
          {index < filled && (
            <motion.span
              animate={{ scaleY: lit ? 1 : 0 }}
              className="absolute inset-0 origin-bottom bg-site-ai-caps-meter-on"
              initial={reduced ? false : { scaleY: 0 }}
              key={cycle}
              transition={{
                delay: index * TICK_STAGGER_S,
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
}
