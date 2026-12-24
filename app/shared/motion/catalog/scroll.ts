import type { MotionCatalogEntry } from './types';

export const SCROLL_ENTRIES = {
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
      'Sticky stack where the card underneath leaves as the next one slides over it: look recede shrinks, rises and darkens it, look tilt shrinks, tilts and fades it.',
    title: 'Recede stack',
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
  'scroll-pill-stage': {
    exports: ['ScrollPillStage'],
    group: 'scroll',
    summary:
      'Pinned stage with flying cards: each rises from the bottom centre, grows 0.28 to 1 and straightens into two columns around a device; on phones they arrive one by one, drift up and fade.',
    title: 'Scroll pill stage',
  },
  'scroll-folder-drop': {
    exports: ['ScrollFolderDrop'],
    group: 'scroll',
    summary:
      'Pinned stage where badges leave one after another, curve into a glass folder turning and shrinking behind its front panel (which dips on each landing), while the camera follows down to the title. Static under reduced motion.',
    title: 'Scroll folder drop',
  },
  'card-deal': {
    exports: ['CardDeal'],
    group: 'scroll',
    summary:
      'Scroll-driven stage that deals cards: they leave one stack above the row, fan out with a slight tilt, turn over one after another from back to front, then the header fades up; hover lifts a card 14px. Not pinned. Scales down on narrower screens; below 900px the cards sit in a grid and turn over as they enter view.',
    title: 'Card deal',
  },
  'pinned-story': {
    exports: ['PinnedStory', 'useStickyProgress'],
    group: 'scroll',
    summary:
      'Pinned stage where each step wipes its picture up from the bottom with a 1.18 to 1 zoom, the previous one fades behind and the copy swaps with a 24px lift; progress bar. Stacks below 900px.',
    title: 'Pinned story',
  },
} as const satisfies Record<string, MotionCatalogEntry>;
