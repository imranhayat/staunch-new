import { type MotionValue, useMotionValue, useMotionValueEvent, useScroll } from 'motion/react';
import { type RefObject, useEffect, useRef } from 'react';

/**
 * Pixels scrolled while a stage is stuck, from 0 to `length`. `trackRef` is the element that holds the sticky stage
 * and a spacer of `length` px; `top` is the stage's sticky offset. Drives pinned scroll effects without
 * CSS scroll timelines, and re-measures when the page layout changes.
 */
export function useStickyProgress(
  trackRef: RefObject<HTMLElement | null>,
  top: number,
  length: number,
): MotionValue<number> {
  const { scrollY } = useScroll();
  const progress = useMotionValue(0);
  const start = useRef(0);

  const update = () => {
    progress.set(Math.min(Math.max(scrollY.get() - start.current, 0), length));
  };

  useMotionValueEvent(scrollY, 'change', update);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      start.current = track.getBoundingClientRect().top + window.scrollY - top;
      progress.set(Math.min(Math.max(window.scrollY - start.current, 0), length));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(document.body);
    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [trackRef, top, length, progress]);

  return progress;
}
