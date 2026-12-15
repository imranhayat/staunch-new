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
  'border-light': {
    exports: ['BorderLight'],
    group: 'loop',
    summary:
      'Container with a light that keeps running around its border, one lap every 5 seconds.',
    title: 'Border light',
  },
  drift: {
    exports: ['Drift'],
    group: 'loop',
    summary: 'Slow zoom-and-pan on a background image, alternating every 18 seconds.',
    title: 'Drift',
  },
  sheen: {
    exports: ['Sheen'],
    group: 'loop',
    summary: 'Soft light that passes over the layer beneath it every 7 seconds.',
    title: 'Sheen',
  },
  'path-light': {
    exports: ['PathLight'],
    group: 'loop',
    summary: 'Comet of light travelling along an SVG path (tail, glow, head), staggered per line.',
    title: 'Path light',
  },
  'slot-cycle': {
    exports: ['SlotCycle'],
    group: 'loop',
    summary:
      'Items step through fixed slots with their own size and opacity; the top one wraps to the bottom.',
    title: 'Slot cycle',
  },
  'drag-marquee': {
    exports: ['useDragMarquee'],
    group: 'loop',
    summary:
      'Hook: seamless auto-drifting track you can drag, swipe or nudge with arrows; pauses on hover and focus.',
    title: 'Drag marquee hook',
  },
  'use-replay-counter': {
    exports: ['useReplayCounter'],
    group: 'loop',
    summary:
      'Hook: play counter that ticks when its element is first on screen and every N seconds after; use it as a key so charts and count-ups restart together.',
    title: 'Replay counter hook',
  },
  'tick-dial': {
    exports: ['TickDial'],
    group: 'media',
    summary:
      'Decorative arc of thin ticks with one long highlight tick that glides to a fractional position on a spring.',
    title: 'Tick dial',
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
  'video-loop': {
    exports: ['VideoLoop'],
    group: 'media',
    summary:
      'Muted looping background video that plays only on screen; poster under reduced motion.',
    title: 'Video loop',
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
  'recede-stack': {
    exports: ['RecedeStack'],
    group: 'scroll',
    summary:
      'Sticky stack where the card underneath shrinks, rises and darkens as the next one slides over it.',
    title: 'Recede stack',
  },
  'use-card-carousel': {
    exports: ['useCardCarousel'],
    group: 'pointer',
    summary:
      'Hook: paged card carousel with an eased glide per card, drag or swipe with flick-to-nearest and arrow-key paging.',
    title: 'Card carousel hook',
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
  'connected-cards': {
    exports: ['ConnectedCards'],
    group: 'loop',
    summary:
      'Numbered cards joined by a dashed line: slide in from the right, light sweep every 7s, pulsing badge with spinning ring, a dot travelling each connector and a lime glow at mid screen.',
    title: 'Connected cards',
  },
  'scroll-reveal': {
    exports: ['ScrollReveal'],
    group: 'scroll',
    summary:
      'Scroll-linked entrance: opacity and a 44px rise (or 70px slide from the right) follow how far the element has entered the viewport.',
    title: 'Scroll reveal',
  },
  'scroll-rows': {
    exports: ['ScrollRows'],
    group: 'scroll',
    summary:
      'Pinned list whose numbered rows fill word by word in turn while the matching picture crossfades (scale 1.06 to 1). Stacks below 900px.',
    title: 'Scroll rows',
  },
  'pinned-story': {
    exports: ['PinnedStory', 'useStickyProgress'],
    group: 'scroll',
    summary:
      'Pinned stage where each step wipes its picture up from the bottom with a 1.18 to 1 zoom, the previous one fades behind and the copy swaps with a 24px lift; progress bar. Stacks below 900px.',
    title: 'Pinned story',
  },
} as const satisfies Record<string, MotionCatalogEntry>;

export type MotionName = keyof typeof MOTION_CATALOG;
