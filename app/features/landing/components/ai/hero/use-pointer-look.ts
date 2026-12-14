import { useMotionValue, useSpring } from 'motion/react';
import { type RefObject, useEffect } from 'react';

/** Pointer distance, in px, at which the gaze is fully turned toward it. */
const REACH_PX = 420;
const SPRING = { damping: 22, mass: 0.6, stiffness: 160 };

/**
 * Where the pointer is relative to the centre of `ref`, as a sprung vector of length 0 to 1 per axis pair.
 * It reaches full length at `REACH_PX` away, so moving the mouse right over the element still turns the gaze.
 * Touch input is ignored, and when `enabled` is false or the pointer leaves the page it eases back to the centre.
 */
export function usePointerLook(ref: RefObject<Element | null>, enabled: boolean) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const lookX = useSpring(x, SPRING);
  const lookY = useSpring(y, SPRING);

  useEffect(() => {
    const rest = () => {
      x.set(0);
      y.set(0);
    };

    if (!enabled) {
      rest();
      return;
    }

    const onMove = (event: PointerEvent) => {
      const target = ref.current;

      if (event.pointerType === 'touch' || !target) {
        return;
      }
      const box = target.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const distance = Math.hypot(dx, dy) || 1;
      const scale = Math.min(1, distance / REACH_PX) / distance;

      x.set(dx * scale);
      y.set(dy * scale);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', rest);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', rest);
    };
  }, [enabled, ref, x, y]);

  return { x: lookX, y: lookY };
}
