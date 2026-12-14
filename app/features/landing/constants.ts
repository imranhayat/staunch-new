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

const LOGO_HEIGHT = 36;
const LOGO_TALL_HEIGHT = 44;
const LOGO_MAX_WIDTH = 150;
const LOGO_SLOT_COUNT = 5;

/** Fits a logo into the 182x60 reel cell: 36px tall, 150px at most, a little taller for near-square marks. */
function wallLogo(name: string, asset: SiteAsset): LogoItem {
  const aspect = asset.width / asset.height;
  const height = aspect < 1.5 ? LOGO_TALL_HEIGHT : LOGO_HEIGHT;

  const width = Math.round(Math.min(LOGO_MAX_WIDTH, height * aspect));

  return { height: Math.round(width / aspect), name, src: asset.src, width };
}

/** Every client logo in colour, once. The first five are what the wall shows before it starts cycling. */
const LOGO_WALL_LOGOS: readonly LogoItem[] = [
  wallLogo('Bliv', CLIENT_LOGOS.bliv),
  wallLogo('Fiverr', CLIENT_LOGOS.fiverr),
  wallLogo('Karpa Health', CLIENT_LOGOS.karpa),
  wallLogo('BackOps AI', CLIENT_LOGOS.backops),
  wallLogo('Cliniloop', CLIENT_LOGOS.cliniloop),
  wallLogo('SaferHealth', CLIENT_LOGOS.saferhealth),
  wallLogo('FunctionRx', CLIENT_LOGOS.functionrx),
  wallLogo('Wizard Bid', CLIENT_LOGOS.wizardbid),
  wallLogo('LearnerPass', CLIENT_LOGOS.learnerpass),
  wallLogo('SonarRx', CLIENT_LOGOS.sonarrx),
  wallLogo('Instashowing', CLIENT_LOGOS.instashowing),
  wallLogo('Homebldr', CLIENT_LOGOS.homebldrFull),
  wallLogo('StellarGRE', CLIENT_LOGOS.stellargre),
  wallLogo('ScholarDen', CLIENT_LOGOS.scholarden),
  wallLogo('Animetics', CLIENT_LOGOS.animetics),
  wallLogo('AutoBox', CLIENT_LOGOS.autobox),
  wallLogo('Bam Leads', CLIENT_LOGOS.bamleads),
  wallLogo('CruisersLINK', CLIENT_LOGOS.cruiserslink),
  wallLogo('GetPricingPower', CLIENT_LOGOS.getpricingpower),
  wallLogo('HealthNet Homecare', CLIENT_LOGOS.healthnethomecare),
  wallLogo('Hitch', CLIENT_LOGOS.hitch),
  wallLogo('Macrohive', CLIENT_LOGOS.macrohive),
  wallLogo('Oneproof', CLIENT_LOGOS.oneproof),
  wallLogo('PathSync', CLIENT_LOGOS.pathsync),
  wallLogo('PsycHacks', CLIENT_LOGOS.psychacks),
  wallLogo('Repair Pricer', CLIENT_LOGOS.repairpricerYellow),
  wallLogo('Service Raider', CLIENT_LOGOS.serviceraider),
  wallLogo('Whirpul', CLIENT_LOGOS.whirpul),
];

/** Logos dealt round-robin into the reel slots, so each slot cycles through its own share. */
export const LOGO_WALL_SLOTS: readonly LogoSlot[] = Array.from(
  { length: LOGO_SLOT_COUNT },
  (_, slot) => LOGO_WALL_LOGOS.filter((_, index) => index % LOGO_SLOT_COUNT === slot),
);

function lcm(a: number, b: number): number {
  const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
  return (a * b) / gcd(a, b);
}

export const REEL = {
  dwellMs: 1500,
  durationSeconds: 0.64,
  ease: [0.65, 0, 0.35, 1],
  staggerSeconds: 0.12,
  stepPx: 60,
  /** Step counter wraps after a whole number of laps for every slot, so no slot jumps at the wrap. */
  steps: LOGO_WALL_SLOTS.map((slot) => slot.length).reduce(lcm, 1),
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
