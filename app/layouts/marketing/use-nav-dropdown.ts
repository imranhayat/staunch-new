import { type RefObject, useCallback, useEffect, useState } from 'react';

/**
 * Which navbar group is open. Hover (mouse only), click, Enter and Space open it; Escape, a click outside,
 * and focus leaving the group close it. One group is open at a time.
 */
export function useNavDropdown(rootRef: RefObject<HTMLElement | null>) {
  const [openLabel, setOpenLabel] = useState<string | null>(null);

  const close = useCallback(() => setOpenLabel(null), []);

  useEffect(() => {
    if (!openLabel) return;

    const root = rootRef.current;
    const onPointerDown = (event: PointerEvent) => {
      if (root && event.target instanceof Node && !root.contains(event.target)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const trigger = root?.querySelector<HTMLElement>('[aria-expanded="true"]');
      close();
      trigger?.focus();
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [close, openLabel, rootRef]);

  return { close, openLabel, setOpenLabel };
}
