import type { MotionCatalogEntry } from './types';

export const REVEAL_ENTRIES = {
  appear: {
    exports: ['Appear'],
    group: 'reveal',
    summary:
      "Entrance wrapper with presets 'fade', 'slide-left', 'slide-right', 'lift', 'rise', 'scale' on mount or in view.",
    title: 'Appear',
  },
  'height-collapse': {
    exports: ['HeightCollapse', 'PlusMinusIcon'],
    group: 'reveal',
    summary:
      'Animated height 0 to auto panel for accordions and disclosures, plus a plus/minus icon.',
    title: 'Height collapse',
  },
  'burger-morph': {
    exports: ['BurgerMorph'],
    group: 'reveal',
    summary: 'Three-bar hamburger that morphs into an X.',
    title: 'Burger morph',
  },
  'menu-drop': {
    exports: ['MenuDrop'],
    group: 'reveal',
    summary:
      'Mobile menu panel that drops in with staggered items, scrim, Escape, scroll lock and focus handling.',
    title: 'Menu drop',
  },
  entrance: {
    exports: ['Entrance'],
    group: 'reveal',
    summary:
      "First-paint hero entrances: 'rise', 'drop', 'fade' (opacity only) and 'settle' (zoom-out fade for background media).",
    title: 'Entrance',
  },
  'blur-sweep': {
    exports: ['BlurSweep'],
    group: 'reveal',
    summary: 'Blur layer that wipes down over a card on hover or focus, with a soft mask edge.',
    title: 'Blur sweep',
  },
  'hover-slide': {
    exports: ['HoverSlide'],
    group: 'reveal',
    summary:
      'Content that slides in from above or below and fades in while its group is hovered or focused.',
    title: 'Hover slide',
  },
  'grow-in': {
    exports: ['GrowIn'],
    group: 'reveal',
    summary:
      'Decorative layer that grows and fades in when scrolled into view (glow, colour wash).',
    title: 'Grow in',
  },
  'count-up': {
    exports: ['CountUp'],
    group: 'reveal',
    summary:
      'Number that counts up from 0 to its value when it scrolls into view, optionally repeating every N seconds; final value without motion.',
    title: 'Count up',
  },
  lightbox: {
    exports: ['Lightbox'],
    group: 'reveal',
    summary:
      'Full-screen media viewer in a portal: Escape, backdrop or close button closes; scroll lock, Tab trap, focus return.',
    title: 'Lightbox',
  },
  'hover-zoom': {
    exports: ['HoverZoom'],
    group: 'reveal',
    summary:
      'Wrapper that zooms its image about 8.7% over 0.8s on hover or focus, clipped to the wrapper corners.',
    title: 'Hover zoom',
  },
  'panel-accordion': {
    exports: ['PanelAccordion'],
    group: 'reveal',
    summary:
      'Pinned accordion of tall panels: one open, the rest narrow strips with a vertical label and a blurred picture. Scrolling the stage steps through them, clicking opens one.',
    title: 'Panel accordion',
  },
  'mobile-accordion': {
    exports: ['MobileAccordion', 'MobileAccordionMedia'],
    group: 'reveal',
    summary:
      'Phone list of titles with dividers: tapping one opens its picture and copy and closes the previous one. First starts open; scrolling never changes it.',
    title: 'Mobile accordion',
  },
  'tech-tile': {
    exports: ['TechTile'],
    group: 'reveal',
    summary:
      'Frosted square tile with a coloured glow that rises in with the scroll; hover lifts it, brightens the glow and tilts the icon.',
    title: 'Tech tile',
  },
} as const satisfies Record<string, MotionCatalogEntry>;
