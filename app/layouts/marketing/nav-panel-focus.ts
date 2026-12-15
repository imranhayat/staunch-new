import type { KeyboardEvent } from 'react';

/** Marks a link in a desktop submenu so arrow keys can walk them. */
export const NAV_ITEM_ATTR = 'data-nav-item';

const ITEM_SELECTOR = `[${NAV_ITEM_ATTR}]`;

/** The focusable links of an open submenu, in reading order. */
export function navItems(panel: ParentNode): HTMLElement[] {
  return Array.from(panel.querySelectorAll<HTMLElement>(ITEM_SELECTOR));
}

/**
 * Arrow keys move focus between the links of a submenu; Home and End jump to the ends.
 * `vertical` uses Up and Down, `horizontal` uses Left and Right.
 */
export function moveNavFocus(event: KeyboardEvent<HTMLElement>, axis: 'horizontal' | 'vertical') {
  const forward = axis === 'vertical' ? 'ArrowDown' : 'ArrowRight';
  const back = axis === 'vertical' ? 'ArrowUp' : 'ArrowLeft';
  if (![forward, back, 'Home', 'End'].includes(event.key)) return;

  const items = navItems(event.currentTarget);
  const index = items.findIndex((item) => item === document.activeElement);
  if (items.length === 0) return;

  const next =
    event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? items.length - 1
        : (index + (event.key === forward ? 1 : -1) + items.length) % items.length;

  event.preventDefault();
  items[next]?.focus();
}
