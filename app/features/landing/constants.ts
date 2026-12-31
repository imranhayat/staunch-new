import type { SiteAsset } from '@/shared/site';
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

const LOGO_HEIGHT = 48;
const LOGO_TALL_HEIGHT = 56;
const LOGO_MAX_WIDTH = 190;
const LOGO_SLOT_COUNT = 5;
const LOGO_NARROW_SLOT_COUNT = 3;

/** Fits a logo into the 208x72 reel cell: 48px tall, 190px at most, a little taller for near-square marks. */
function wallLogo(name: string, asset: SiteAsset): LogoItem {
  const aspect = asset.width / asset.height;
  const height = aspect < 1.5 ? LOGO_TALL_HEIGHT : LOGO_HEIGHT;

  const width = Math.round(Math.min(LOGO_MAX_WIDTH, height * aspect));

  return { height: Math.round(width / aspect), name, src: asset.src, width };
}

/**
 * The clients, in the order they appear: the first five are what the wall shows before it starts cycling,
 * and every slot has more than one logo so each one flips. Other logos stay in `CLIENT_LOGOS` for the pages that use them.
 */
const LOGO_WALL_LOGOS: readonly LogoItem[] = [
  wallLogo('Bliv', CLIENT_LOGOS.bliv),
  wallLogo('Fiverr', CLIENT_LOGOS.fiverr),
  wallLogo('Karpa Health', CLIENT_LOGOS.karpa),
  wallLogo('BackOps AI', CLIENT_LOGOS.backops),
  wallLogo('Sparrowell', CLIENT_LOGOS.sparrowell),
  wallLogo('SaferHealth', CLIENT_LOGOS.saferhealth),
  wallLogo('FunctionRx', CLIENT_LOGOS.functionrx),
  wallLogo('WizardBid', CLIENT_LOGOS.wizardbid),
  wallLogo('LearnerPass', CLIENT_LOGOS.learnerpass),
  wallLogo('Instashowing', CLIENT_LOGOS.instashowing),
  wallLogo('MacroHive', CLIENT_LOGOS.macrohive),
  wallLogo('StellarGRE', CLIENT_LOGOS.stellargre),
  wallLogo('Animetics', CLIENT_LOGOS.animetics),
  wallLogo('Service Raider', CLIENT_LOGOS.serviceraider),
  wallLogo('Bam Leads', CLIENT_LOGOS.bamleads),
  wallLogo('SonarRx', CLIENT_LOGOS.sonarrx),
  wallLogo('Hitch', CLIENT_LOGOS.hitch),
  wallLogo('OneProof', CLIENT_LOGOS.oneproof),
  wallLogo('PsychHacks', CLIENT_LOGOS.psychacks),
  wallLogo('AutoBox', CLIENT_LOGOS.autobox),
  wallLogo('Scholarden', CLIENT_LOGOS.scholarden),
];

function dealIntoSlots(slotCount: number): readonly LogoSlot[] {
  return Array.from({ length: slotCount }, (_, slot) =>
    LOGO_WALL_LOGOS.filter((_, index) => index % slotCount === slot),
  );
}

/** Logos dealt round-robin into the reel slots, so each slot cycles through its own share. */
export const LOGO_WALL_SLOTS: readonly LogoSlot[] = dealIntoSlots(LOGO_SLOT_COUNT);

/** Up to 1023px the wall is one row of three slots, so every client takes a turn in list order. */
export const LOGO_WALL_NARROW_SLOTS: readonly LogoSlot[] = dealIntoSlots(LOGO_NARROW_SLOT_COUNT);

export const REEL = {
  durationSeconds: 0.64,
  ease: [0.65, 0, 0.35, 1],
  /** Time between one logo starting to flip and the next slot starting, so the wall flips one by one. */
  gapMs: 1600,
  stepPx: 72,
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

/** Turns a dark logo light in the dark theme without shifting its hues. Kept whole so Tailwind finds both classes. */
export const DARK_LOGO_FILTER = 'dark:invert dark:hue-rotate-180';
