import { type RefObject, useEffect } from 'react';

/**
 * Writes how far the page has scrolled past the hero's top, in pixels, to its `--y` custom property. The hero's
 * layers read it in CSS, so a scroll moves them without a React render. Nothing is written under reduced motion.
 */
export function useHeroDepth(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const hero = ref.current;
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    let last = -1;
    const write = () => {
      frame = 0;
      const y = Math.round(
        Math.min(Math.max(-hero.getBoundingClientRect().top, 0), hero.offsetHeight),
      );
      if (y === last) return;
      last = y;
      hero.style.setProperty('--y', String(y));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(write);
    };

    write();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref]);
}
