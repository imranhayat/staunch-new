import type { MotionCatalogEntry } from './types';

export const BUTTON_ENTRIES = {
  'roll-button': {
    exports: ['RollButton'],
    group: 'button',
    summary:
      'Site button whose icon swaps diagonally while the label rolls, on hover or focus. Optional pill corners.',
    title: 'Rolling button',
  },
  'cta-button': {
    exports: ['CtaButton'],
    group: 'button',
    summary:
      'Site button as a link or a button: the label rolls up (0.4s) and a light gradient fades over the fill on hover or focus; never changes size. The roll lives in the base Button.',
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
