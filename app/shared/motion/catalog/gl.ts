import type { MotionCatalogEntry } from './types';

export const GL_ENTRIES = {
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
