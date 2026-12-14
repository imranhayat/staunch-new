import { CLIENT_LOGOS } from '@/shared/site/logos';

import type { CaseStudy } from '../industry-types';
import { BEHANCE_CASE_STUDY_URLS, svgLogo } from './helpers';

export const EDTECH_CASE_STUDIES = [
  {
    art: 'ribbons',
    bgClassName:
      'md:inset-auto md:top-[96px] md:left-[383px] md:h-[765px] md:w-[981px] md:max-w-none',
    bgHeight: 1107,
    bgSrc: '/images/landing/case-stellargre-phone.webp',
    bgWidth: 1421,
    description:
      'Engineered a digital learning experience that brings structured preparation, realistic practice, and performance insights together to help students prepare more effectively.',
    href: BEHANCE_CASE_STUDY_URLS.stellargre,
    id: 'stellargre',
    overlayGradient:
      'linear-gradient(63.4deg, var(--color-site-surface-stellar) 530px, transparent 987px)',
    surfaceClassName: 'bg-site-surface-stellar',
    industry: 'Edtech',
    logo: svgLogo('StellarGRE', CLIENT_LOGOS.stellargreWordmarkWhite, 303),
    subtitle: 'Rethinking How Students Prepare for the GRE',
    tagAccentClassName: 'bg-site-tag-stellargre-accent',
    tagClassName: 'bg-site-tag-stellargre text-fg-inverse',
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
    href: BEHANCE_CASE_STUDY_URLS.scholarden,
    id: 'scholarden',
    industry: 'Edtech',
    overlayGradient:
      'linear-gradient(63.4deg, var(--color-site-case-scholarden) 500px, transparent 1075px)',
    logo: svgLogo('ScholarDen', CLIENT_LOGOS.scholarden, 203),
    subtitle: 'Simplifying the Path to International Education',
    tagAccentClassName: 'bg-site-tag-scholarden-accent',
    tagClassName: 'bg-site-tag-scholarden text-site-text-dark',
    tags: ['Test Preparation', 'Higher Education Consultancy'],
    title: 'ScholarDen',
    tone: 'dark',
  },
] as const satisfies readonly CaseStudy[];
