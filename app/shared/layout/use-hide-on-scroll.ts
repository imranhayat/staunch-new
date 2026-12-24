import { useEffect, useState } from 'react';

/** Scroll distance that counts as a deliberate move; smaller jitters (trackpads, touch rest) are ignored. */
const MIN_DELTA = 8;
/** The bar always shows within this distance of the top of the page. */
const TOP_ZONE = 80;

/**
 * True while the page is being scrolled down and false while it is scrolled up, so a fixed bar can slip away
 * when the reader moves on and come back as soon as they turn round. It never hides within `TOP_ZONE` of the
 * top, nor while `locked` is true (a menu is open or focus is inside the bar).
 */
export function useHideOnScroll(locked: boolean) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (locked) return;

    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;

      if (y <= TOP_ZONE) {
        setHidden(false);
        lastY = y;

        return;
      }

      if (Math.abs(delta) < MIN_DELTA) return;

      setHidden(delta > 0);
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [locked]);

  return !locked && hidden;
}
