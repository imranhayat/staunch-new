import { BOOK_CALL_URL } from '@/shared/site';
import type { CaseStat } from '@/shared/site/case-study';

export type MobileTabKey = 'api' | 'offline' | 'perm' | 'push' | 'touch';
export type MobilePlatform = 'and' | 'ios';
export type MobileAccent = 'blue' | 'green' | 'violet';
export type MobileMode = 'dark' | 'light';

export const MOBILE_HERO_COPY = {
  description:
    'We develop Android and iOS applications engineered for real-world use. From intuitive interfaces to reliable backend systems, we build products that perform as your business grows.',
  primaryCta: { href: BOOK_CALL_URL, label: 'Discuss your Mobile App' },
  secondaryCta: { href: '#work', label: 'View our work' },
  /** The heading breaks after "Speed," so the second line reads "Stability, and Scale". */
  titleLines: ['Mobile Apps Built for Speed,', 'Stability, and Scale'],
} as const;

export interface MobileTab {
  alt: string;
  description: string;
  key: MobileTabKey;
  title: string;
  /** The phone slides to the bottom of its panel on screens that show the lower half of the app. */
  low: boolean;
}

export const MOBILE_TABS: readonly MobileTab[] = [
  {
    alt: 'Tour de Lights notification settings',
    description: 'Alerts people choose, so the app has a reason to reach them.',
    key: 'push',
    low: false,
    title: 'Push notifications',
  },
  {
    alt: 'Concept screen: Tour de Lights ready for offline use',
    description: 'Saved content and routes that keep working without a signal.',
    key: 'offline',
    low: false,
    title: 'Offline use',
  },
  {
    alt: 'Tour de Lights location permission request',
    description: 'Location and camera access asked clearly, only when needed.',
    key: 'perm',
    low: true,
    title: 'Device permissions',
  },
  {
    alt: 'Wizard Bins order scanning screen',
    description: 'Orders, stock and scans kept in step with your systems.',
    key: 'api',
    low: true,
    title: 'Backend integrations',
  },
  {
    alt: 'Tour de Lights home screen',
    description: 'Thumb-friendly layouts with clear paths between screens.',
    key: 'touch',
    low: true,
    title: 'Touch and navigation',
  },
];

/** The accent dots; each maps to the screenshot set drawn in that colour. */
export const MOBILE_ACCENTS: readonly {
  /** The dot's fill. */
  className: string;
  key: MobileAccent;
  label: string;
  /** Sets `--mobile-accent`, the colour of the chosen tab's icon. */
  scopeClassName: string;
}[] = [
  {
    className: 'bg-info-1400',
    key: 'blue',
    label: 'Blue',
    scopeClassName: '[--mobile-accent:var(--color-info-1400)]',
  },
  {
    className: 'bg-primary',
    key: 'violet',
    label: 'Violet',
    scopeClassName: '[--mobile-accent:var(--color-primary)]',
  },
  {
    className: 'bg-success-strong',
    key: 'green',
    label: 'Green',
    scopeClassName: '[--mobile-accent:var(--color-success-strong)]',
  },
];

/** Only the permissions screen was shot on Android; every other tab shows the iOS one. */
export function mobileScreenSrc(
  tab: MobileTabKey,
  platform: MobilePlatform,
  accent: MobileAccent,
  mode: MobileMode,
) {
  const shot = tab === 'perm' ? platform : 'ios';
  return `/images/mobile-app/screens/${tab}-${shot}-${accent}-${mode}.webp`;
}

/** The designers' stand-in for the apps-shipped figure ("X+") stays until the real number is given. */
export const MOBILE_STATS: readonly CaseStat[] = [
  { accent: '+', caption: 'years of expertise', value: '9' },
  { accent: '+', caption: 'Mobile Apps Shipped', value: 'X' },
  { accent: '+', caption: 'Raised by Clients', value: '$50M' },
];

export const MOBILE_CTA = {
  action: { href: BOOK_CALL_URL, label: 'Book a Call' },
  title: 'Got a Mobile App Idea Ready to Build?',
} as const;

export const MOBILE_ENGAGEMENT = {
  accent: 'Fits Your Needs',
  lead: 'Pick the Model that',
} as const;
