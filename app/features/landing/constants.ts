import { BOOK_CALL_URL, CLIENT_LOGOS } from '@/shared/site';

import type { HeroMedia, LogoItem, LogoSlot } from './types';

export const HERO_COPY = {
  description:
    'Building healthcare platforms, AI-powered applications, and custom software solutions for businesses across industries to scale.',
  primaryCta: { href: BOOK_CALL_URL, label: 'Book a Discovery call' },
  secondaryCta: { href: '#featured', label: 'View our work' },
  title: 'Scaling Businesses with AI and Domain Expertise',
} as const;

export const HERO_MEDIA: HeroMedia = {
  poster: '/images/landing/hero-poster.webp',
  videoMp4: '/videos/landing/hero.mp4',
  videoWebm: '/videos/landing/hero.webm',
};

export const NETWORK_GLOW_MEDIA: HeroMedia = {
  poster: '/images/landing/health-network-glow.webp',
  videoMp4: '/videos/landing/network-glow.mp4',
  videoWebm: '/videos/landing/network-glow.webm',
};

const svgLogo = (name: string, asset: { src: string }, width: number): LogoItem => ({
  name,
  src: asset.src,
  width,
});

export const LOGO_WALL_SLOTS: readonly LogoSlot[] = [
  [svgLogo('Bliv', CLIENT_LOGOS.bliv, 72), svgLogo('SaferHealth', CLIENT_LOGOS.saferhealth, 140)],
  [
    svgLogo('Fiverr', CLIENT_LOGOS.fiverr, 133),
    svgLogo('FunctionRx', CLIENT_LOGOS.functionrx, 110),
  ],
  [
    svgLogo('Karpa Health', CLIENT_LOGOS.karpa, 128),
    svgLogo('Wizard Bid', CLIENT_LOGOS.wizardbid, 150),
  ],
  [
    svgLogo('BackOps AI', CLIENT_LOGOS.backops, 115),
    svgLogo('Cliniloop', CLIENT_LOGOS.cliniloop, 150),
  ],
  [
    svgLogo('Cliniloop', CLIENT_LOGOS.cliniloop, 150),
    svgLogo('LearnerPass', CLIENT_LOGOS.learnerpass, 150),
  ],
];

export const REEL = {
  dwellMs: 1500,
  durationSeconds: 0.64,
  ease: [0.65, 0, 0.35, 1],
  stepPx: 60,
  steps: 10,
} as const;

export const MVP_BARS = [
  { left: 0, top: 103, width: 80 },
  { left: 24, top: 123, width: 82 },
  { left: 24, top: 143, width: 56 },
  { left: 106, top: 143, width: 85 },
  { left: 134, top: 163, width: 82 },
  { left: 106, top: 183, width: 82 },
] as const;

export const PATIENT_BARS = [
  { left: 0, top: 78 },
  { left: 26, top: 55 },
  { left: 53, top: 39 },
  { left: 79, top: 49 },
  { left: 105, top: 17 },
  { left: 131, top: 21 },
  { left: 158, top: 35 },
  { left: 184, top: 0 },
] as const;

export const CHART_GRID_LINES = [0, 1, 2, 3, 4, 5, 6, 7] as const;
