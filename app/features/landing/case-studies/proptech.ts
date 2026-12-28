import { CLIENT_LOGOS } from '@/shared/site/logos';

import type { CaseStudy } from '../industry-types';
import { CASE_STUDY_PAGE_PATHS, svgLogo } from './helpers';

export const PROPTECH_CASE_STUDIES = [
  {
    bgClassName: 'md:inset-auto md:-top-44 md:-left-73 md:h-251 md:w-445 md:max-w-none',
    bgHeight: 941,
    bgSrc: '/images/landing/case-instashowing-bg.webp',
    bgWidth: 1672,
    description:
      'We built a centralized platform for booking property showings, coordinating appointments, and managing offers, all in one place.',
    href: CASE_STUDY_PAGE_PATHS.instashowing,
    id: 'instashowing',
    industry: 'Proptech',
    logo: svgLogo('Instashowing', CLIENT_LOGOS.instashowingWhite, 180),
    subtitle: 'From Showing Chaos to Seamless Scheduling',
    tags: ['Real-Time Market Visibility'],
    title: 'Instashowing',
    tone: 'light',
    tintClassName: '[--case-tint:var(--color-brand-instashowing-deep)]',
  },
  {
    bgHeight: 992,
    bgSrc: '/images/landing/case-homebldr-bg.webp',
    bgWidth: 1586,
    description:
      'Helping real estate investors uncover renovation potential, evaluate rental returns, and compare opportunities with AI-powered property analysis.',
    href: CASE_STUDY_PAGE_PATHS.homebldr,
    id: 'homebldr',
    industry: 'Proptech',
    logo: { alt: 'Homebldr', height: 36, src: '/images/landing/logo-homebldr.png', width: 129 },
    subtitle: 'From Property Data to Smarter Investments',
    tags: ['30,000+ Active Users', '1M+ Listings'],
    title: 'Homebldr',
    tone: 'dark',
    tintClassName: '[--case-tint:var(--color-brand-homebldr-deep)]',
  },
  {
    bgClassName: 'md:inset-auto md:-top-7 md:left-0 md:h-220 md:w-full',
    bgHeight: 1024,
    bgSrc: '/images/ai/case-repairpricer-bg.webp',
    bgWidth: 1536,
    description:
      'A platform simplifying repair estimation with localized pricing, powered by a custom-trained model built on 400,000+ inspection reports.',
    href: CASE_STUDY_PAGE_PATHS.repairpricer,
    id: 'repairpricer',
    contentClassName: 'md:max-w-134',
    industry: 'Proptech',
    logo: {
      alt: 'Repair Pricer',
      height: CLIENT_LOGOS.repairpricerLockup.height,
      src: CLIENT_LOGOS.repairpricerLockup.src,
      width: CLIENT_LOGOS.repairpricerLockup.width,
    },
    subtitle: 'Turning home inspections into actionable repair estimates',
    tags: ['Home Inspection', 'Smarter Negotiation'],
    title: 'Resolv by Repair Pricer',
    tone: 'light',
    tintClassName: '[--case-tint:var(--color-brand-repairpricer-deep)]',
  },
] as const satisfies readonly CaseStudy[];
