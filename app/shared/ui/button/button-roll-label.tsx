import { motion } from 'motion/react';
import { type RefObject, useEffect, useRef, useState } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

/** The label roll: 0.4s on the emphasized curve (0.2, 0, 0, 1). */
export const BUTTON_ROLL_TRANSITION = { duration: 0.4, ease: [0.2, 0, 0, 1] } as const;

/** Label size, in px, before and after a "grow" button rolls (14 to 16). */
const GROW_FROM = 14;
const GROW_TO = 16;

const BUTTON_SELECTOR = '[data-slot="button"]';

/**
 * True while the button that holds `ref` is hovered (mouse or pen), keyboard-focused, or shown as a state
 * specimen (`data-force`). False when the button is disabled. Listens on the button itself, so it works for
 * `<button>` and for links rendered through `asChild`.
 */
export function useButtonRolling(ref: RefObject<HTMLElement | null>) {
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    const button = ref.current?.closest<HTMLElement>(BUTTON_SELECTOR);
    if (!button) return;
    // A pointer already over the button (or focus already on it) when this mounts sends no enter event.
    let hovered = button.matches(':hover');
    let focused = button.matches(':focus-visible');

    const sync = () => {
      const disabled =
        button.matches(':disabled') || button.getAttribute('aria-disabled') === 'true';
      const forced = ['hover', 'focus', 'active'].includes(button.dataset.force ?? '');
      setRolling(!disabled && (hovered || focused || forced));
    };
    const enter = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      hovered = true;
      sync();
    };
    const leave = () => {
      hovered = false;
      sync();
    };
    const focusIn = () => {
      focused = button.matches(':focus-visible');
      sync();
    };
    const focusOut = () => {
      focused = false;
      sync();
    };

    button.addEventListener('pointerenter', enter);
    button.addEventListener('pointerleave', leave);
    button.addEventListener('focusin', focusIn);
    button.addEventListener('focusout', focusOut);
    const observer = new MutationObserver(sync);
    observer.observe(button, {
      attributeFilter: ['data-force', 'disabled', 'aria-disabled'],
      attributes: true,
    });
    sync();

    return () => {
      button.removeEventListener('pointerenter', enter);
      button.removeEventListener('pointerleave', leave);
      button.removeEventListener('focusin', focusIn);
      button.removeEventListener('focusout', focusOut);
      observer.disconnect();
    };
  }, [ref]);

  return rolling;
}

type ButtonRollLabelProps = {
  children: string | number;
  /** The label starts at 14px and grows to 16px while it rolls. The box is sized for 16px so the button keeps its width. */
  grow?: boolean;
};

/**
 * Text of a site button. Two copies are stacked in a clipped box one line tall; on hover or keyboard focus the stack
 * slides up one line (the copy underneath takes its place) over 0.4s. Static under reduced motion.
 */
export function ButtonRollLabel({ children, grow = false }: ButtonRollLabelProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const rolling = useButtonRolling(ref) && !reduced;

  return (
    <span className="relative block h-lh overflow-hidden" data-slot="button-label" ref={ref}>
      {grow ? (
        <span aria-hidden className="invisible block text-body-lg">
          {children}
        </span>
      ) : null}
      <motion.span
        animate={{ y: rolling ? '-50%' : '0%' }}
        className={
          grow
            ? 'absolute inset-x-0 top-0 flex flex-col items-center'
            : 'flex flex-col items-center'
        }
        initial={false}
        transition={BUTTON_ROLL_TRANSITION}
      >
        <motion.span
          animate={grow ? { fontSize: rolling ? GROW_TO : GROW_FROM } : undefined}
          className="block"
          initial={false}
          transition={BUTTON_ROLL_TRANSITION}
        >
          {children}
        </motion.span>
        <span aria-hidden className={grow ? 'block text-body-lg' : 'block'}>
          {children}
        </span>
      </motion.span>
    </span>
  );
}
