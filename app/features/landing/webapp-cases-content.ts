import { BOOK_CALL_URL } from '@/shared/site';
import { CLIENT_LOGOS } from '@/shared/site/logos';

import { pickCaseStudies } from './case-studies';
import { svgLogo } from './case-studies/helpers';
import { ALL_CASES_HREF } from './case-study-content/related';
import type { CaseStudy } from './industry-types';

export const WEB_APP_CASES_COPY = {
  allCta: { label: 'View All Case Studies' },
  id: 'web-app-cases',
  primaryCta: { href: BOOK_CALL_URL, label: 'Discuss Your Web App' },
  title: 'Web Apps We Have Built',
} as const;

/** The designers' stand-in lines for the Wizard Bins & Auctions card. Replace them once the final copy is written. */
const WIZARD_BINS_PLACEHOLDER = {
  description: '[Short description of the Wizard Bins and Auctions web app]',
  subtitle: '[One-line description needed]',
} as const;

const [bliv, backops, instashowing] = pickCaseStudies(['bliv', 'backops', 'instashowing']);

// It takes the InstaShowing card's layout (picture placement, tablet fade) and swaps in its own picture and logo.
const wizardBins: CaseStudy = {
  ...instashowing,
  ...WIZARD_BINS_PLACEHOLDER,
  bgHeight: 1320,
  bgSrc: '/images/landing/case-wizardbins-bg.webp',
  bgWidth: 2200,
  contentClassName: 'md:max-w-100',
  href: ALL_CASES_HREF,
  id: 'wizardbins',
  industry: 'Web app',
  logo: svgLogo('Wizard Bins & Auctions', CLIENT_LOGOS.wizardbid, 220),
  tags: [],
  tintClassName: '[--case-tint:var(--color-brand-scholarden-deep)]',
  title: 'Wizard Bins & Auctions',
};

export const WEB_APP_CASES: readonly CaseStudy[] = [bliv, wizardBins, backops, instashowing];
