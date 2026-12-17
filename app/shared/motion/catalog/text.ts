import type { MotionCatalogEntry } from './types';

export const TEXT_ENTRIES = {
  'roll-letters': {
    exports: ['RollLetters', 'RollLink'],
    group: 'text',
    summary: 'Per-letter roll-up text on hover; RollLink wraps it as a nav anchor.',
    title: 'Rolling letters',
  },
  'scroll-fill-text': {
    exports: ['ScrollFillText'],
    group: 'text',
    summary:
      'Words fill from a rest colour to an active colour as the heading scrolls through the viewport; optional second tone via softFrom and softColor.',
    title: 'Scroll-fill text',
  },
  'blur-in-words': {
    exports: ['BlurInWords'],
    group: 'text',
    summary: 'Words spring in from a blur with a stagger when the heading enters the viewport.',
    title: 'Blur-in words',
  },
  'letters-in': {
    exports: ['LettersIn'],
    group: 'text',
    summary:
      'Heading entrance: each letter rolls up out of a word mask with a stagger, from the first paint.',
    title: 'Letters in',
  },
  'rotating-word': {
    exports: ['RotatingWord'],
    group: 'text',
    summary:
      'Cycles through words with the button text roll; slot widths ease so the word keeps its spacing.',
    title: 'Rotating word',
  },
} as const satisfies Record<string, MotionCatalogEntry>;
