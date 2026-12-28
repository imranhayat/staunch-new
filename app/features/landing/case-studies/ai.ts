import { CLIENT_LOGOS } from '@/shared/site/logos';

import type { CaseStudy } from '../industry-types';
import { CASE_STUDY_PAGE_PATHS } from './helpers';

export const AI_CASE_STUDIES = [
  {
    bgClassName: 'md:object-left',
    bgHeight: 1681,
    bgSrc: '/images/ai/case-backops-bg.webp',
    bgWidth: 2800,
    description:
      'AI-powered platform helping logistics, manufacturing, and distribution businesses automate claims processing, shipment tracking, status updates, and customer support across their operations.',
    href: CASE_STUDY_PAGE_PATHS.backops,
    id: 'backops',
    contentClassName: 'md:max-w-124',
    industry: 'AI-Powered Supply Chain',
    logo: {
      alt: 'BackOps',
      className: 'mt-3 ml-1.5 brightness-0 invert',
      height: 25.1,
      src: CLIENT_LOGOS.backops.src,
      width: 108,
    },
    subtitle: 'Intelligent Supply Chain Automation',
    tags: ['Autonomous Operations'],
    title: 'BackOps',
    tone: 'light',
    tintClassName: '[--case-tint:var(--color-brand-backops-deep)]',
  },
  {
    bgClassName: 'md:inset-auto md:top-0 md:-left-55 md:h-216 md:w-384 md:max-w-none',
    bgHeight: 941,
    bgSrc: '/images/ai/case-writenow-bg.webp',
    bgWidth: 1672,
    description:
      'A platform simplifying insurance reporting, generating carrier-ready GLRs from inspection photos and claim documents in just 4 minutes.',
    href: CASE_STUDY_PAGE_PATHS.writenow,
    id: 'writenow',
    contentClassName: 'md:max-w-111',
    industry: 'InsurTech',
    logo: {
      alt: 'Write Now',
      height: 45.4,
      src: CLIENT_LOGOS.writenowWhite.src,
      width: 93.2,
    },
    subtitle: 'From property inspections to carrier-ready reports',
    tags: ['Generative AI', 'Claims Automation'],
    title: 'Write Now AI',
    tone: 'light',
    tintClassName: '[--case-tint:var(--color-brand-writenow-deep)]',
  },
  {
    bgClassName: 'md:max-1300:object-cover 1300:object-fill',
    bgHeight: 716,
    bgSrc: '/images/ai/case-fiverr-bg.webp',
    bgWidth: 1190,
    description:
      'A platform simplifying content monetization, transforming daily social posts into affiliate-linked blog articles with automated publishing.',
    href: CASE_STUDY_PAGE_PATHS.fiverr,
    id: 'fiverr',
    contentClassName: 'md:max-w-113',
    industry: 'Open AI',
    logo: {
      alt: 'Fiverr',
      className: 'mt-2.5 ml-4 opacity-80',
      height: 41.5,
      src: CLIENT_LOGOS.fiverrWhite.src,
      width: 128.2,
    },
    subtitle: 'Turning social content into monetized blog posts',
    tags: ['AI Automation'],
    title: 'Fiverr AI Tool',
    tone: 'light',
    tintClassName: '[--case-tint:var(--color-brand-fiverr-deep)]',
  },
] as const satisfies readonly CaseStudy[];
