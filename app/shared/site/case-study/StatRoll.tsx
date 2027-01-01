import { useEffect, useRef, useState } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

type Phase = 'done' | 'roll' | 'zero';

const DIGITS = Array.from({ length: 20 }, (_, index) => index % 10);

/**
 * A stat figure whose digits roll up from 0 each time it scrolls into view, one wheel per digit.
 * The server renders the final figure, so it reads correctly without JavaScript; under reduced motion it never rolls.
 */
export function StatRoll({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('done');

  useEffect(() => {
    const element = ref.current;
    if (!element || reduced || typeof IntersectionObserver === 'undefined') return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        window.clearTimeout(timer);
        if (entries[entries.length - 1]?.isIntersecting) {
          timer = window.setTimeout(() => setPhase('roll'), 60);
        } else {
          setPhase('zero');
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [reduced, value]);

  let wheel = 0;
  return (
    <span aria-label={value} className="inline-flex" ref={ref} role="img">
      {value.split('').map((character, index) => {
        if (!/[0-9]/.test(character)) {
          return (
            <span aria-hidden key={index}>
              {character}
            </span>
          );
        }
        const order = wheel++;
        const offset = phase === 'zero' ? 0 : 10 + Number(character);
        return (
          <span aria-hidden className="inline-block h-[1lh] overflow-hidden align-top" key={index}>
            <span
              className="flex flex-col"
              style={{
                transform: `translateY(${-offset}lh)`,
                transition:
                  phase === 'roll'
                    ? `transform ${1.2 + order * 0.25}s cubic-bezier(0.16, 1, 0.3, 1)`
                    : 'none',
              }}
            >
              {DIGITS.map((digit, position) => (
                <span className="h-[1lh]" key={position}>
                  {digit}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
