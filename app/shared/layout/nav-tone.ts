import { type RefObject, useEffect, useState } from 'react';
import { useLocation, useMatches } from 'react-router';

import { useResolvedTheme } from '@/shared/lib/theme';

/** The surface the navbar sits on: `on-dark` is the light glass bar, `on-light` the dark-text bar. */
export type NavTone = 'on-dark' | 'on-light';

export type NavToneHandle = {
  navTone?: NavTone | ((data: unknown) => NavTone);
};

/** Marks a section whose surface the colour test cannot read (a picture, a gradient). */
export const NAV_TONE_ATTRIBUTE = 'data-nav-tone';

/**
 * Set on a marked section that stays a bright picture in the dark theme. A marked section without it
 * turns dark there, so the bar keeps its light-on-dark look.
 */
export const NAV_TONE_STAYS_LIGHT_ATTRIBUTE = 'data-nav-tone-stays-light';

/** Contrast with white equals contrast with near-black at this relative luminance. */
const LIGHT_SURFACE_LUMINANCE = 0.18;
const MIN_OPAQUE_ALPHA = 0.6;

/** The route's own tone, used on the server and until the first scroll reading. */
function useRouteNavTone(): NavTone {
  const match = useMatches().at(-1);
  const navTone = (match?.handle as NavToneHandle | undefined)?.navTone;

  if (typeof navTone === 'function') return navTone(match?.loaderData);

  return navTone ?? 'on-dark';
}

let probe: CanvasRenderingContext2D | null | undefined;
const colourCache = new Map<string, readonly [number, number, number, number] | null>();

/** Reads any CSS colour (hex, rgb, oklch, color-mix) as sRGB through a one-pixel canvas. */
function readColour(value: string) {
  const cached = colourCache.get(value);
  if (cached !== undefined) return cached;

  probe ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  let result: readonly [number, number, number, number] | null = null;

  if (probe) {
    probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = '#000';
    probe.fillStyle = value;
    probe.fillRect(0, 0, 1, 1);
    const [r = 0, g = 0, b = 0, a = 0] = probe.getImageData(0, 0, 1, 1).data;
    result = [r, g, b, a / 255];
  }

  colourCache.set(value, result);

  return result;
}

function luminance([r, g, b]: readonly [number, number, number, number]) {
  const [lr = 0, lg = 0, lb = 0] = [r, g, b].map((channel) => {
    const value = channel / 255;

    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

/** Walks the elements under a point, top first: the first marked section or opaque background decides. */
function toneAt(x: number, y: number, header: HTMLElement): NavTone | null {
  for (const element of document.elementsFromPoint(x, y)) {
    if (header.contains(element)) continue;

    const marked = element.getAttribute(NAV_TONE_ATTRIBUTE);
    if (marked === 'on-light' || marked === 'on-dark') {
      const dark = document.documentElement.dataset.theme === 'dark';

      return dark && !element.hasAttribute(NAV_TONE_STAYS_LIGHT_ATTRIBUTE) ? 'on-dark' : marked;
    }

    const colour = readColour(getComputedStyle(element).backgroundColor);
    if (colour && colour[3] >= MIN_OPAQUE_ALPHA) {
      return luminance(colour) > LIGHT_SURFACE_LUMINANCE ? 'on-light' : 'on-dark';
    }
  }

  return null;
}

/**
 * Tone of the fixed navbar. Starts from the route's tone, then follows whatever sits under the bar while the page
 * scrolls: a section marked with `data-nav-tone`, otherwise the first opaque background colour under it.
 */
export function useNavTone(headerRef: RefObject<HTMLElement | null>): NavTone {
  const routeTone = useRouteNavTone();
  const { pathname } = useLocation();
  const theme = useResolvedTheme();
  const [detected, setDetected] = useState<NavTone | null>(null);

  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      const header = headerRef.current;
      if (!header) return;
      // Read where the bar rests, not where it is: it may be slid out of view or part way back.
      const restingCentre =
        Number.parseFloat(getComputedStyle(header).top) + header.offsetHeight / 2;
      setDetected(toneAt(window.innerWidth / 2, restingCentre, header));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
    };
  }, [headerRef, pathname, theme]);

  return detected ?? routeTone;
}
