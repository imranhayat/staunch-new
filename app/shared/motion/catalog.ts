export type MotionGroup =
  'button' | 'text' | 'reveal' | 'loop' | 'media' | 'scroll' | 'pointer' | 'gl';

export type MotionCatalogEntry = {
  /** Component(s) or hook that implement the animation, all exported from `@/shared/motion`. */
  exports: string[];
  group: MotionGroup;
  /** What it does and what to feed it. */
  summary: string;
  title: string;
};

/**
 * Every named animation in the library. Ask for one by its key ("add `roll-button` to the hero")
 * and the matching export is dropped into that section.
 */
export const MOTION_CATALOG = {
  'roll-button': {
    exports: ['RollButton'],
    group: 'button',
    summary:
      'Pill button: the label rolls up and the icon swaps diagonally on hover or focus. Site variants.',
    title: 'Rolling button',
  },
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
      'Words fill from a rest colour to an active colour as the heading scrolls through the viewport.',
    title: 'Scroll-fill text',
  },
  'blur-in-words': {
    exports: ['BlurInWords'],
    group: 'text',
    summary: 'Words spring in from a blur with a stagger when the heading enters the viewport.',
    title: 'Blur-in words',
  },
  appear: {
    exports: ['Appear'],
    group: 'reveal',
    summary:
      "Entrance wrapper with presets 'fade', 'slide-left', 'slide-right', 'rise', 'scale' on mount or in view.",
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
  marquee: {
    exports: ['Marquee'],
    group: 'loop',
    summary: 'Infinite horizontal ticker with edge fade, reverse and pause on hover.',
    title: 'Marquee',
  },
  'circle-ticker': {
    exports: ['CircleTicker'],
    group: 'loop',
    summary: 'Large slowly rotating wheel of image tiles.',
    title: 'Circle ticker',
  },
  'scale-slideshow': {
    exports: ['ScaleSlideshow'],
    group: 'media',
    summary:
      'Auto-advancing slideshow where slides scale 0.5 to 1; works inline in a headline or as a hero carousel.',
    title: 'Scale slideshow',
  },
  'fan-carousel': {
    exports: ['FanCarousel'],
    group: 'media',
    summary: 'Five cards fanned out; hovering one lifts it and reflows the rest.',
    title: 'Fan carousel',
  },
  'float-tile': {
    exports: ['FloatTile'],
    group: 'media',
    summary: 'Tile that springs from 0.9 to 1 in view and lifts on hover.',
    title: 'Float tile',
  },
  'use-autoplay-interval': {
    exports: ['useAutoplayInterval'],
    group: 'media',
    summary:
      'Hook: interval that waits for load, pauses off-screen and on hidden tabs, never runs under reduced motion.',
    title: 'Autoplay interval hook',
  },
  'stack-cards': {
    exports: ['StackCards', 'StackCard'],
    group: 'scroll',
    summary:
      'Sticky stacked cards; the covered card scales down, rotates and fades as the next one slides over.',
    title: 'Stack cards',
  },
  'horizontal-scroll': {
    exports: ['HorizontalScroll'],
    group: 'scroll',
    summary: 'Pinned section where vertical scroll drives a horizontal track.',
    title: 'Horizontal scroll',
  },
  'scroll-stage-3d': {
    exports: ['ScrollStage3D'],
    group: 'scroll',
    summary: 'Sticky stage that scales and tilts in 3D with scroll, with drifting glow blobs.',
    title: '3D scroll stage',
  },
  'smooth-scroll': {
    exports: ['SmoothScroll', 'useLenis'],
    group: 'scroll',
    summary:
      'Lenis smooth scrolling provider with eased hash links. Opt-in: mount once at the layout root.',
    title: 'Smooth scroll',
  },
  'dual-cursor': {
    exports: ['DualCursor'],
    group: 'pointer',
    summary: 'Desktop dot plus trailing ring cursor with magnetic pull on interactive elements.',
    title: 'Dual cursor',
  },
  'gradient-lava': {
    exports: ['GradientLava', 'LavaBackdrop'],
    group: 'gl',
    summary: 'WebGL animated gradient canvas and an off-screen-pausing backdrop wrapper.',
    title: 'Gradient lava',
  },
  'logo-glass': {
    exports: ['LogoGlass'],
    group: 'gl',
    summary: 'Liquid-glass WebGL render of a logo mask with a static fallback image.',
    title: 'Logo glass',
  },
} as const satisfies Record<string, MotionCatalogEntry>;

export type MotionName = keyof typeof MOTION_CATALOG;
