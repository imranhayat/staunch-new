import { BOOK_CALL_URL } from '@/shared/site';
import { CLIENT_LOGOS } from '@/shared/site/logos';

import { svgLogo } from './case-studies/helpers';
import { ALL_CASES_HREF } from './case-study-content/related';
import type { CaseStudy } from './industry-types';

export const MOBILE_CASES_COPY = {
  allCta: { label: 'View All Case Studies' },
  id: 'work',
  primaryCta: { href: BOOK_CALL_URL, label: 'Discuss Your Mobile App' },
  title: 'Our Mobile Builds',
} as const;

/** A white chip so a dark logo reads on the card's picture. */
const LOGO_CHIP = 'box-content rounded-lg bg-white px-3 py-2';

/** The designers' stand-in lines for the two apps whose copy is not written yet. Replace them once it is. */
const placeholder = (app: string) =>
  ({
    description: `[Short description of the ${app} app]`,
    subtitle: '[One-line description needed]',
  }) as const;

/** The card layout shared by all five: the picture sits behind, the text column stays narrow. */
const base = {
  bgClassName: 'md:object-[100%_50%]',
  bgHeight: 1320,
  bgWidth: 2200,
  contentClassName: 'md:max-w-100',
  href: ALL_CASES_HREF,
  tone: 'light',
} as const;

export const MOBILE_CASES: readonly CaseStudy[] = [
  {
    ...base,
    bgHeight: 1319,
    bgSrc: '/images/landing/case-mob-instashowing-bg.webp',
    description: 'Property showings scheduled and managed from the phone.',
    id: 'mob-instashowing',
    industry: 'Proptech',
    logo: {
      ...svgLogo('InstaShowing', CLIENT_LOGOS.instashowingBrand, 180),
      className: LOGO_CHIP,
    },
    stores: [
      {
        href: 'https://play.google.com/store/apps/details?id=co.systemplus.instashowing',
        kind: 'google-play',
      },
      { href: 'https://apps.apple.com/us/app/instashowing/id1580970872', kind: 'app-store' },
    ],
    subtitle: 'From Showing Chaos to Seamless Scheduling',
    tags: ['Showing scheduling'],
    tintClassName: '[--case-tint:var(--color-brand-instashowing-deep)]',
    title: 'InstaShowing',
  },
  {
    ...base,
    bgHeight: 1377,
    bgSrc: '/images/landing/case-mob-stellargre-bg.webp',
    description: 'Flashcards and quizzes that help students build GRE vocabulary.',
    id: 'mob-stellargre',
    industry: 'Edtech',
    logo: svgLogo('StellarGRE', CLIENT_LOGOS.stellargreWhite, 280),
    stores: [
      {
        href: 'https://play.google.com/store/apps/details?id=co.systemplus.stellargre',
        kind: 'google-play',
      },
      {
        href: 'https://apps.apple.com/in/app/stellargre-vocab-flashcards/id1668110596',
        kind: 'app-store',
      },
    ],
    subtitle: 'GRE vocabulary, one deck at a time',
    tags: ['GRE Preparation'],
    tintClassName: '[--case-tint:var(--color-brand-stellargre-deep)]',
    title: 'StellarGRE',
  },
  {
    ...base,
    ...placeholder('Function RX'),
    bgSrc: '/images/landing/case-mob-functionrx-bg.webp',
    id: 'mob-functionrx',
    stores: [
      {
        href: 'https://play.google.com/store/apps/details?id=com.functionrx.app&hl=en',
        kind: 'google-play',
      },
      { href: 'https://apps.apple.com/us/app/functionrx/id6757368981', kind: 'app-store' },
    ],
    industry: 'Mobile app',
    logo: { ...svgLogo('Function RX', CLIENT_LOGOS.functionrx, 140), className: LOGO_CHIP },
    tags: [],
    tintClassName: '[--case-tint:var(--color-brand-bliv-deep)]',
    title: 'Function RX',
  },
  {
    ...base,
    ...placeholder('Wizard Bins & Auctions'),
    bgSrc: '/images/landing/case-mob-wizardbins-bg.webp',
    id: 'mob-wizardbins',
    stores: [
      {
        href: 'https://play.google.com/store/apps/details?id=com.wizardauction.app',
        kind: 'google-play',
      },
      { href: 'https://apps.apple.com/us/app/wizard-auctions/id6769445193', kind: 'app-store' },
    ],
    industry: 'Mobile app',
    logo: svgLogo('Wizard Bins & Auctions', CLIENT_LOGOS.wizardbid, 220),
    tags: [],
    tintClassName: '[--case-tint:var(--color-brand-scholarden-deep)]',
    title: 'Wizard Bins & Auctions',
  },
  {
    ...base,
    bgHeight: 1321,
    bgSrc: '/images/landing/case-mob-tourdelights-bg.webp',
    description: 'Browse decorated light displays near you, get directions and rate each stop.',
    id: 'mob-tourdelights',
    industry: 'Mobile app',
    logo: {
      alt: 'Tour de Lights',
      height: 74,
      src: '/images/mobile-app/logo-tourdelights.png',
      width: 166,
    },
    stores: [
      {
        href: 'https://play.google.com/store/apps/details?id=com.tourdelights&hl=en',
        kind: 'google-play',
      },
      { href: 'https://apps.apple.com/in/app/tour-de-lights/id6753988914', kind: 'app-store' },
    ],
    subtitle: 'Find the best holiday lights nearby',
    tags: ['Maps'],
    tintClassName: '[--case-tint:var(--color-brand-bliv-deep)]',
    title: 'Tour de Lights',
  },
];
