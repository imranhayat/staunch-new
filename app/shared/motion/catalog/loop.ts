import type { MotionCatalogEntry } from './types';

export const LOOP_ENTRIES = {
  marquee: {
    exports: ['Marquee'],
    group: 'loop',
    summary: 'Infinite horizontal ticker with edge fade, reverse and pause on hover.',
    title: 'Marquee',
  },
  'orbit-ring': {
    exports: ['OrbitRing'],
    group: 'loop',
    summary:
      'Items orbiting an ellipse with depth scale and tilt; when settled, items with a spot fly to it and float while the rest drift out and fade. One frame loop writes transforms straight to the DOM, pauses off screen, rests settled under reduced motion.',
    title: 'Orbit ring',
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
  'connected-cards': {
    exports: ['ConnectedCards'],
    group: 'loop',
    summary:
      'Numbered cards joined by a dashed line: slide in from the right, light sweep every 7s, pulsing badge with spinning ring, a dot travelling each connector and a lime glow at mid screen.',
    title: 'Connected cards',
  },
} as const satisfies Record<string, MotionCatalogEntry>;
