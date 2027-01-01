import { BOOK_CALL_URL } from '@/shared/site';
import { CLIENT_LOGOS } from '@/shared/site/logos';

import { pickCaseStudies } from './case-studies';
import { boxedLogo } from './case-studies/helpers';
import { ALL_CASES_HREF } from './case-study-content/related';
import type { CaseStudy } from './industry-types';

export const WEB_APP_CASES_COPY = {
  allCta: { label: 'View All Case Studies' },
  id: 'web-app-cases',
  primaryCta: { href: BOOK_CALL_URL, label: 'Discuss Your Web App' },
  title: 'Web Apps We Have Built',
} as const;

const [blivCase, backopsCase, instashowingCase, stellargreCase] = pickCaseStudies([
  'bliv',
  'backops',
  'instashowing',
  'stellargre',
]);

// Each logo gets a box sized by its visible artwork, so the five read as the same weight on one left edge.
const bliv: CaseStudy = {
  ...blivCase,
  logo: boxedLogo('Bliv', blivCase.logo.src, 131, 71, '-mt-px -ml-0.5'),
};
const backops: CaseStudy = {
  ...backopsCase,
  logo: boxedLogo(
    backopsCase.logo.alt,
    backopsCase.logo.src,
    180,
    42,
    'mt-3.25 brightness-0 invert',
  ),
};
const instashowing: CaseStudy = {
  ...instashowingCase,
  logo: boxedLogo('Instashowing', instashowingCase.logo.src, 204, 54, 'mt-1.75'),
};
const stellargre: CaseStudy = {
  ...stellargreCase,
  logo: boxedLogo('StellarGRE', stellargreCase.logo.src, 243, 57, 'mt-1.5 -ml-0.75'),
};

// It takes the InstaShowing card's layout (picture placement, tablet fade) and swaps in its own picture and logo.
const wizardBins: CaseStudy = {
  ...instashowing,
  bgHeight: 1320,
  bgSrc: '/images/landing/case-wizardbins-bg.webp',
  bgWidth: 2200,
  contentClassName: 'md:max-w-100',
  description:
    'We brought daily in-store deals and online auctions together through real-time bidding, inventory management, and seamless order fulfillment, powering 230,000+ listed items across 8 store locations and 9,000+ active buyers.',
  href: ALL_CASES_HREF,
  id: 'wizardbins',
  industry: 'RetailTech',
  logo: boxedLogo('Wizard Bins & Auctions', CLIENT_LOGOS.wizardbid.src, 226, 53, 'mt-2'),
  subtitle: 'More Ways to Discover Deals and Save on Everyday Finds',
  tags: ['Online Auctions', 'Real-Time Bidding'],
  tintClassName: '[--case-tint:var(--color-brand-scholarden-deep)]',
  title: 'Wizard Bins & Auctions',
};

export const WEB_APP_CASES: readonly CaseStudy[] = [
  bliv,
  wizardBins,
  backops,
  instashowing,
  stellargre,
];
