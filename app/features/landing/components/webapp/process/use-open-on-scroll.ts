import { type RefObject, useEffect, useState } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

/** A card opens once its top is above this share of the viewport height, and closes again on the way back. */
const OPEN_LINE = 0.62;

/**
 * Which cards of the list are open. The first is always open; under reduced motion all of them are.
 * `listRef` is the list whose children are the cards.
 */
export function useOpenOnScroll(listRef: RefObject<HTMLElement | null>, count: number) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState<readonly boolean[]>(() =>
    Array.from({ length: count }, (_, i) => i === 0),
  );

  useEffect(() => {
    const list = listRef.current;
    if (!list || reduced) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * OPEN_LINE;
      const next = Array.from(list.children, (card, index) =>
        index === 0 ? true : card.getBoundingClientRect().top < line,
      );
      setOpen((current) =>
        current.every((value, index) => value === next[index]) ? current : next,
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [listRef, reduced]);

  return reduced ? Array.from({ length: count }, () => true) : open;
}
