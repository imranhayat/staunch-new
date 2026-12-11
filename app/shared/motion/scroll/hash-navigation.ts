import type Lenis from 'lenis';

/** Programmatic "scroll to section" runs longer than wheel inertia so nav links feel smooth. */
export const HASH_SCROLL_DURATION = 1.85;

/** Exponential ease out: fast start, long soft landing. */
export const hashScrollEasing = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export interface HashLink {
  path: string;
  hash: string;
}

/** The same-origin `path#hash` an anchor points to, or null for external, new-tab, download or hash-less links. */
export function resolveHashLink(anchor: HTMLAnchorElement): HashLink | null {
  const href = anchor.getAttribute('href');

  if (!href || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) {
    return null;
  }

  try {
    const url = new URL(href, window.location.href);

    if (url.origin !== window.location.origin || url.hash.length < 2) {
      return null;
    }

    return { path: url.pathname, hash: url.hash };
  } catch {
    return null;
  }
}

/** The element a `#hash` points to, or null when it is missing or malformed. */
export function findHashTarget(hash: string): HTMLElement | null {
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

interface ScrollToTargetOptions {
  immediate?: boolean;
  duration?: number;
}

/** Scrolls to `target`, honouring its CSS `scroll-margin-top`. Uses Lenis when ready, native scrolling before that. */
export function scrollToHashTarget(
  lenis: Lenis | null,
  target: HTMLElement,
  { immediate = false, duration = HASH_SCROLL_DURATION }: ScrollToTargetOptions = {},
) {
  if (!lenis) {
    target.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth', block: 'start' });

    return;
  }

  const scrollMargin = parseInt(window.getComputedStyle(target).scrollMarginTop, 10) || 0;

  lenis.scrollTo(target, {
    immediate,
    offset: -scrollMargin,
    duration: immediate ? undefined : duration,
    easing: immediate ? undefined : hashScrollEasing,
  });
}
