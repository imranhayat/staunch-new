import { CLIENT_LOGOS } from '@/shared/site/logos';

import type { CaseStudy } from '../industry-types';
import { CASE_STUDY_PAGE_PATHS, svgLogo } from './helpers';

export const EDTECH_CASE_STUDIES = [
  {
    art: 'ribbons',
    bgClassName: 'md:inset-auto md:top-24 md:left-96 md:h-191 md:w-245 md:max-w-none',
    bgHeight: 1107,
    bgSrc: '/images/landing/case-stellargre-phone.webp',
    bgWidth: 1421,
    mobileBgClassName:
      'max-md:inset-x-0 max-md:inset-y-auto max-md:top-14 max-md:h-64 max-md:mask-b-from-60% max-md:object-contain max-md:object-top',
    description:
      'Engineered a digital learning experience that brings structured preparation, realistic practice, and performance insights together to help students prepare more effectively.',
    href: CASE_STUDY_PAGE_PATHS.stellargre,
    id: 'stellargre',
    overlayGradient: 'linear-gradient(63.4deg, var(--color-info-1750) 530px, transparent 987px)',
    surfaceClassName: 'bg-info-1750',
    industry: 'Edtech',
    logo: svgLogo('StellarGRE', CLIENT_LOGOS.stellargreWordmarkWhite, 303),
    subtitle: 'Rethinking How Students Prepare for the GRE',
    tagAccentClassName: 'bg-primary-pressed',
    tagClassName: 'bg-info-1600 text-fg-inverse',
    tags: ['GRE Preparation', 'Personalized Learning'],
    title: 'StellarGRE',
    tone: 'light',
  },
  {
    bgHeight: 992,
    bgSrc: '/images/landing/case-scholarden-bg.webp',
    bgWidth: 1586,
    description:
      'Built a digital experience that makes academic preparation, university applications, and scholarship guidance more accessible and manageable for students.',
    contentClassName: 'md:max-w-100',
    ctaVariant: 'soft',
    href: CASE_STUDY_PAGE_PATHS.scholarden,
    id: 'scholarden',
    industry: 'Edtech',
    overlayGradient: 'linear-gradient(63.4deg, var(--color-primary-100) 500px, transparent 1075px)',
    logo: svgLogo('ScholarDen', CLIENT_LOGOS.scholarden, 203),
    subtitle: 'Simplifying the Path to International Education',
    tagAccentClassName: 'bg-primary-450',
    tagClassName: 'bg-primary-100 text-neutral-2200',
    tags: ['Test Preparation', 'Higher Education Consultancy'],
    title: 'ScholarDen',
    tone: 'dark',
  },
] as const satisfies readonly CaseStudy[];
