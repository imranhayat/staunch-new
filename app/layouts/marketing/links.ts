import type { LinksFunction } from 'react-router';

const FONTS = ['inter-tight-latin-wght-normal', 'dm-mono-latin-500-normal'];

/** The display and label fonts every marketing page uses above the fold (Inter is preloaded by the root). */
export const links: LinksFunction = () =>
  FONTS.map((name) => ({
    rel: 'preload',
    href: `/fonts/${name}.woff2`,
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous' as const,
  }));
