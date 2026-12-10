import { cn } from '@/shared/lib/utils';

import { rootClass, toneClass } from './constants';
import type { BannerTone, BannerVariant } from './types';

export function resolveTone(variant: BannerVariant): BannerTone {
  return variant === 'error' ? 'danger' : variant;
}

export function getRootClassName(tone: BannerTone, className?: string) {
  return cn(rootClass, toneClass[tone], className);
}

export function isTextAction(action: unknown) {
  return typeof action === 'string' || typeof action === 'number';
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Where focus goes when `banner` is dismissed: the first control of the next banner, else the last
 * control of the previous one, else nothing (the browser keeps focus on the body). Never an element
 * outside the banners, so closing one banner cannot jump to an unrelated control.
 */
export function findBannerFocusTarget(banner: HTMLElement): HTMLElement | null {
  const scope = banner.parentElement;
  if (!scope) return null;

  const banners = Array.from(scope.querySelectorAll<HTMLElement>(':scope > [data-slot="banner"]'));
  const index = banners.indexOf(banner);
  const controls = (node: HTMLElement) => Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE));
  for (const next of banners.slice(index + 1)) {
    const found = controls(next)[0];
    if (found) return found;
  }
  for (const previous of banners.slice(0, index).reverse()) {
    const found = controls(previous).at(-1);
    if (found) return found;
  }
  return null;
}
