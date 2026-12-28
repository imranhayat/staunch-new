import { CLIENT_LOGOS } from '@/shared/site/logos';

import type { CaseStudy } from '../industry-types';
import { CASE_STUDY_PAGE_PATHS, svgLogo } from './helpers';

export const PROPTECH_CASE_STUDIES = [
  {
    bgClassName:
      'object-right-bottom md:max-lg:bottom-auto md:max-lg:h-auto md:max-lg:aspect-5/3 md:max-lg:[mask-image:linear-gradient(to_bottom,black_80%,transparent)] lg:max-xl:top-auto lg:max-xl:h-auto lg:max-xl:aspect-5/3 lg:max-xl:[mask-image:linear-gradient(to_bottom,transparent,black_22%)]',
    bgHeight: 1440,
    bgSrc: '/images/landing/case-instashowing-wide.webp',
    bgWidth: 2400,
    className: 'md:max-lg:min-h-213',
    description:
      'We built a centralized platform for booking property showings, coordinating appointments, and managing offers, all in one place.',
    href: CASE_STUDY_PAGE_PATHS.instashowing,
    contentClassName: 'lg:max-w-[max(--spacing(83),calc(100%-(--spacing(152))))]',
    fadeClassName:
      'md:max-lg:from-white md:max-lg:from-45% md:max-lg:via-white md:max-lg:via-45% md:max-lg:to-transparent md:max-lg:to-60% dark:md:max-lg:from-neutral-2200 dark:md:max-lg:via-neutral-2200',
    id: 'instashowing',
    industry: 'Proptech',
    logo: svgLogo('Instashowing', CLIENT_LOGOS.instashowingBrand, 180),
    subtitle: 'From Showing Chaos to Seamless Scheduling',
    tags: ['Real-Time Market Visibility'],
    title: 'Instashowing',
    tone: 'dark',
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
