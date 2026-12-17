import type { MotionCatalogEntry } from './types';

export const BUTTON_ENTRIES = {
  'roll-button': {
    exports: ['RollButton'],
    group: 'button',
    summary:
      'Pill button: the label rolls up and the icon swaps diagonally on hover or focus. Site variants.',
    title: 'Rolling button',
  },
  'cta-button': {
    exports: ['CtaButton'],
    group: 'button',
    summary:
      'Site CTA: a light runs around the border, the label letters roll up and the button lifts; pressing darkens it. Never changes size.',
    title: 'CTA button',
  },
  'icon-pop': {
    exports: ['IconPop'],
    group: 'button',
    summary:
      'Round icon link that lifts and fills white on hover; the glyph turns violet, pops and tilts.',
    title: 'Icon pop',
  },
} as const satisfies Record<string, MotionCatalogEntry>;
