import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from 'react';

import { useAutoplayInterval } from '@/shared/motion/hooks';

const DWELL_MS = 2600;
/** Long enough for the last letter's stagger plus its roll (see `.fx-swap` in motion-entrance.css). */
const ROLL_MS = 900;

// useLayoutEffect warns during server rendering; measuring only matters in the browser.
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Cycles through `words` with the button text roll: every letter slot is a one-line window holding the
 * current letter with the next word's letter beneath it, and the slots roll up one after another.
 * Each slot's width is measured and eases from the current letter's width to the next one's in step
 * with its roll, so the word keeps its natural spacing the whole way through (catalog name: rotating-word).
 * Static first word under reduced motion; pauses off-screen and in a hidden tab.
 */
export function RotatingWord({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [rolling, setRolling] = useState(false);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [widths, setWidths] = useState<number[][] | null>(null);

  // Letter widths per word, re-read when the heading's size changes between breakpoints.
  useBrowserLayoutEffect(() => {
    const root = measureRef.current;
    if (!root) {
      return;
    }
    const read = () =>
      setWidths(
        [...root.children].map((word) =>
          [...word.children].map((char) => char.getBoundingClientRect().width),
        ),
      );
    read();
    const observer = new ResizeObserver(read);
    observer.observe(root);
    return () => observer.disconnect();
  }, [words]);

  const rootRef = useRef<HTMLSpanElement>(null);
  const settleRef = useRef(0);

  // Pauses off-screen and in a hidden tab; never runs under reduced motion (first word stays).
  useAutoplayInterval(
    () => {
      setRolling(true);
      window.clearTimeout(settleRef.current);
      settleRef.current = window.setTimeout(() => {
        setIndex((value) => (value + 1) % words.length);
        setRolling(false);
      }, ROLL_MS);
    },
    { intervalMs: DWELL_MS, rootRef, startDelayMs: 0 },
  );

  useEffect(() => () => window.clearTimeout(settleRef.current), []);

  const nextIndex = (index + 1) % words.length;
  const current = words[index] ?? '';
  const next = words[nextIndex] ?? '';
  const slots = Math.max(current.length, next.length);

  const slotWidth = (slot: number) => {
    if (!widths) {
      return undefined;
    }
    const source = rolling ? widths[nextIndex] : widths[index];
    return source?.[slot] ?? 0;
  };

  return (
    <>
      {/* Screen readers get the list once instead of a word that changes every few seconds. */}
      <span className="sr-only">{words.join(', ')}</span>
      <span
        aria-hidden
        className="fx-swap inline-flex"
        data-rolling={rolling || undefined}
        ref={rootRef}
      >
        {Array.from({ length: slots }, (_, slot) => (
          <span
            className="fx-swap-slot"
            key={slot}
            style={{ '--i': slot, width: slotWidth(slot) } as CSSProperties}
          >
            <span>{current[slot] ?? ''}</span>
            <span>{next[slot] ?? ''}</span>
          </span>
        ))}
      </span>
      {/* Invisible copy of every word, letter by letter, used only to measure widths. */}
      <span aria-hidden className="fx-swap-measure" ref={measureRef}>
        {words.map((word) => (
          <span key={word}>
            {[...word].map((char, position) => (
              <span key={position}>{char}</span>
            ))}
          </span>
        ))}
      </span>
    </>
  );
}
