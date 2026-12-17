import type { MotionCatalogEntry } from './types';

export const MEDIA_ENTRIES = {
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
  'use-media-query': {
    exports: ['useMediaQuery'],
    group: 'media',
    summary: 'Hook: true while a media query matches; reports false on the server and first paint.',
    title: 'Media query hook',
  },
  'screen-cycle': {
    exports: ['ScreenCycle'],
    group: 'media',
    summary:
      'Device mockup whose screen changes by itself: the next picture slides up 2.5% and fades in over 0.3s over the previous one. Pauses off-screen.',
    title: 'Screen cycle',
  },
  'video-loop': {
    exports: ['VideoLoop'],
    group: 'media',
    summary:
      'Muted looping background video that plays only on screen; poster under reduced motion.',
    title: 'Video loop',
  },
} as const satisfies Record<string, MotionCatalogEntry>;
