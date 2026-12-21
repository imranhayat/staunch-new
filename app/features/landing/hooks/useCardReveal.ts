import { type FocusEvent, type PointerEvent, useRef, useState } from 'react';

/**
 * Open state for a card that shows a second face on hover, keyboard focus or a tap. A tap, not a press:
 * scrolling the page with a finger that started on the card must not open it, so the pointer type is
 * remembered from `pointerdown` and acted on at `click`.
 */
export function useCardReveal() {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tapped, setTapped] = useState(false);
  const pointerType = useRef('mouse');

  return {
    handlers: {
      onBlur: () => {
        setFocused(false);
        setTapped(false);
      },
      onClick: () => {
        if (pointerType.current === 'touch') setTapped((value) => !value);
      },
      onFocus: (event: FocusEvent<HTMLElement>) => {
        if (event.currentTarget.matches(':focus-visible')) setFocused(true);
      },
      onPointerDown: (event: PointerEvent) => {
        pointerType.current = event.pointerType;
      },
      onPointerEnter: (event: PointerEvent) => {
        if (event.pointerType !== 'touch') setHovered(true);
      },
      onPointerLeave: (event: PointerEvent) => {
        if (event.pointerType !== 'touch') setHovered(false);
      },
    },
    open: hovered || focused || tapped,
  };
}
