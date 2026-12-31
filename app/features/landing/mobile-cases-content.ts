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

/** The designers' stand-in lines for the app whose copy is not written yet. Replace them once it is. */
const FUNCTION_RX_PLACEHOLDER = {
  description: '[Short description of the Function RX app]',
  subtitle: '[One-line description needed]',
} as const;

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
    description:
      'We built a centralized platform for booking property showings, coordinating appointments, and managing offers, all in one place.',
    id: 'mob-instashowing',
    industry: 'Proptech',
    logo: {
      alt: 'Instashowing',
      height: 47.4,
      src: '/images/mobile-app/logo-instashowing-light.svg',
      width: 180,
    },
    stores: [
      {
        href: 'https://play.google.com/store/apps/details?id=co.systemplus.instashowing',
        kind: 'google-play',
      },
      { href: 'https://apps.apple.com/us/app/instashowing/id1580970872', kind: 'app-store' },
    ],
    subtitle: 'From Showing Chaos to Seamless Scheduling',
    tags: ['Real-Time Market Visibility'],
    tintClassName: '[--case-tint:var(--color-brand-instashowing-deep)]',
    title: 'Instashowing',
  },
  {
    ...base,
    bgHeight: 1377,
    bgSrc: '/images/landing/case-mob-stellargre-bg.webp',
    description:
      'Engineered a digital learning experience that brings structured preparation, realistic practice, and performance insights together to help students prepare more effectively.',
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
    subtitle: 'Rethinking How Students Prepare for the GRE',
    tags: ['GRE Preparation', 'Personalized Learning'],
    tintClassName: '[--case-tint:var(--color-brand-stellargre-deep)]',
    title: 'StellarGRE',
  },
  {
    ...base,
    ...FUNCTION_RX_PLACEHOLDER,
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
    logo: {
      alt: 'Function RX',
      height: 48,
      src: '/images/mobile-app/logo-functionrx-light.svg',
      width: 140,
    },
    tags: [],
    tintClassName: '[--case-tint:var(--color-brand-bliv-deep)]',
    title: 'Function RX',
  },
  {
    ...base,
    bgSrc: '/images/landing/case-mob-wizardbins-bg.webp',
    description:
      'We brought daily in-store deals and online auctions together through real-time bidding, inventory management, and seamless order fulfillment, powering 230,000+ listed items across 8 store locations and 9,000+ active buyers.',
    id: 'mob-wizardbins',
    stores: [
      {
        href: 'https://play.google.com/store/apps/details?id=com.wizardauction.app',
        kind: 'google-play',
      },
      { href: 'https://apps.apple.com/us/app/wizard-auctions/id6769445193', kind: 'app-store' },
    ],
    industry: 'RetailTech',
    logo: svgLogo('Wizard Bins & Auctions', CLIENT_LOGOS.wizardbid, 220),
    subtitle: 'More Ways to Discover Deals and Save on Everyday Finds',
    tags: ['Online Auctions', 'Real-Time Bidding'],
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
