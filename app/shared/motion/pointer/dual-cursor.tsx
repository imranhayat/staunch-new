import { useReducedMotion } from '@/shared/ui/motion';

import { DUAL_CURSOR_ROOT_CLASS, DualCursorLayer } from './dual-cursor-layer';
import { useFinePointer } from './use-fine-pointer';

export interface DualCursorProps {
  className?: string;
  /** CSS selector for elements that grow the ring and pull the cursor toward them. */
  interactiveSelector?: string;
  /** How far the cursor is pulled toward an interactive element's centre (0 to 1). */
  magnetic?: number;
  /** Ring diameter in px at rest. */
  ringSize?: number;
  /** Ring diameter in px over an interactive element. */
  ringSizeHover?: number;
  /** Dot diameter in px at rest. */
  dotSize?: number;
  /** Dot diameter in px over an interactive element. */
  dotSizeHover?: number;
}

/** Interactive targets that grow the ring and get a magnetic pull. */
export const DEFAULT_INTERACTIVE_SELECTOR = [
  'a[href]',
  'button:not(:disabled)',
  '[role="button"]',
  'summary',
  'label[for]',
  'select',
  'input[type="submit"]',
  'input[type="button"]',
  'input[type="reset"]',
  '.cursor-pointer',
].join(',');

/**
 * The CSS that hides the native cursor while the dual cursor is active. It lives here instead of in
 * global CSS; the `<style>` is only rendered while the cursor is on.
 */
const HIDE_NATIVE_CURSOR_CSS = `html.${DUAL_CURSOR_ROOT_CLASS}, html.${DUAL_CURSOR_ROOT_CLASS} * { cursor: none !important; }`;

/**
 * Desktop dual-ring cursor: a dot plus a trailing ring that grows and is magnetically pulled toward
 * interactive elements, and steps aside on text inputs (catalog name: `dual-cursor`).
 * Renders nothing on touch or coarse pointers and under reduced motion.
 */
export function DualCursor({
  className,
  interactiveSelector = DEFAULT_INTERACTIVE_SELECTOR,
  magnetic = 0.18,
  ringSize = 18,
  ringSizeHover = 40,
  dotSize = 6,
  dotSizeHover = 5,
}: DualCursorProps) {
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();

  if (!finePointer || reducedMotion) {
    return null;
  }

  return (
    <>
      <style>{HIDE_NATIVE_CURSOR_CSS}</style>
      <DualCursorLayer
        className={className}
        dotSize={dotSize}
        dotSizeHover={dotSizeHover}
        interactiveSelector={interactiveSelector}
        magnetic={magnetic}
        ringSize={ringSize}
        ringSizeHover={ringSizeHover}
      />
    </>
  );
}
