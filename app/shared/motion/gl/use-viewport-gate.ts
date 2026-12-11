import { type RefObject, useEffect, useState } from 'react';

export type ViewportGate = {
  /** The element is inside the (margin-expanded) viewport right now. */
  isVisible: boolean;
  /** The element has been inside the viewport at least once. Latches true. */
  hasBeenVisible: boolean;
};

/**
 * Tracks viewport visibility with an IntersectionObserver. Both flags start false so the server
 * render and the first client render match. Without IntersectionObserver it reports visible.
 */
export function useViewportGate(
  ref: RefObject<Element | null>,
  rootMargin = '0px',
  enabled = true,
): ViewportGate {
  const [state, setState] = useState<ViewportGate>({ isVisible: false, hasBeenVisible: false });

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) return;

    if (typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setState({ isVisible: true, hasBeenVisible: true }));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        setState((prev) =>
          prev.isVisible === visible && (prev.hasBeenVisible || !visible)
            ? prev
            : { isVisible: visible, hasBeenVisible: prev.hasBeenVisible || visible },
        );
      },
      { rootMargin, threshold: 0 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin, enabled]);

  return state;
}
