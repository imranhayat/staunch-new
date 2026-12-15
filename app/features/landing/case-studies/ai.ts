import { CLIENT_LOGOS } from '@/shared/site/logos';

import type { CaseStudy } from '../industry-types';
import { AI_TAG_ACCENT, AI_TAG_GLASS, CASE_STUDY_PAGE_PATHS } from './helpers';

/*
 * Each wash is the design's diagonal gradient, stop positions already adjusted for the 1.45x scale
 * the wash layer rests at once it has grown in.
 */
export const AI_CASE_STUDIES = [
  {
    bgClassName: 'md:object-left',
    bgHeight: 972,
    bgSrc: '/images/ai/case-backops-bg.webp',
    bgWidth: 1618,
    description:
      'An AI-powered platform helping logistics, manufacturing, and distribution businesses automate shipment management, carrier coordination, claims processing, and streamline supply chain management.',
    href: CASE_STUDY_PAGE_PATHS.backops,
    blurClassName:
      'backdrop-blur-2xs mask-[linear-gradient(48.2deg,black_--spacing(150),transparent_--spacing(238))]',
    id: 'backops',
    contentClassName: 'md:max-w-124',
    industry: 'AI-Powered Supply Chain',
    logo: {
      alt: 'BackOps',
      className: 'mt-3 ml-1.5',
      height: 25.1,
      src: CLIENT_LOGOS.backops.src,
      width: 108,
    },
    overlayGradient: 'linear-gradient(48.2deg, var(--color-warning-850) 187px, transparent 681px)',
    subtitle: 'Intelligent Supply Chain Automation',
    tagAccentClassName: AI_TAG_ACCENT,
    tagClassName: AI_TAG_GLASS,
    tags: ['Autonomous Operations'],
    title: 'BackOps',
    tone: 'light',
  },
  {
    bgClassName: 'md:inset-auto md:top-0 md:-left-55 md:h-216 md:w-384 md:max-w-none',
    bgHeight: 941,
    bgSrc: '/images/ai/case-writenow-bg.webp',
    bgWidth: 1672,
    description:
      'A platform simplifying insurance reporting, generating carrier-ready GLRs from inspection photos and claim documents in just 4 minutes.',
    href: CASE_STUDY_PAGE_PATHS.writenow,
    blurClassName:
      'backdrop-blur-2xs mask-[linear-gradient(58.4deg,black_--spacing(50),transparent_--spacing(175))]',
    id: 'writenow',
    contentClassName: 'md:max-w-111',
    // The design shows "---" placeholders for all three tags.
    industry: '---',
    logo: { alt: 'Write Now', height: 45.4, src: CLIENT_LOGOS.writenow.src, width: 93.2 },
    overlayGradient: 'linear-gradient(58.4deg, var(--color-info-1600) 48px, transparent 575px)',
    subtitle: 'From property inspections to carrier-ready reports',
    tagAccentClassName: AI_TAG_ACCENT,
    tagClassName: AI_TAG_GLASS,
    tags: ['---', '---'],
    title: 'Write Now AI',
    tone: 'light',
  },
  {
    bgClassName: 'md:max-1300:object-cover 1300:object-fill',
    bgHeight: 716,
    bgSrc: '/images/ai/case-fiverr-bg.webp',
    bgWidth: 1190,
    description:
      'A platform simplifying content monetization, transforming daily social posts into affiliate-linked blog articles with automated publishing.',
    href: CASE_STUDY_PAGE_PATHS.fiverr,
    blurClassName:
      'backdrop-blur-2xs mask-[linear-gradient(to_top,black_--spacing(38),transparent_--spacing(125))]',
    id: 'fiverr',
    contentClassName: 'md:max-w-113',
    // The design shows "---" placeholders for all three tags.
    industry: '---',
    logo: {
      alt: 'Fiverr',
      className: 'mt-2.5 ml-4 opacity-80',
      height: 41.5,
      src: CLIENT_LOGOS.fiverrWhite.src,
      width: 128.2,
    },
    overlayGradient:
      'linear-gradient(54.7deg, color-mix(in srgb, var(--color-neutral-1150) 50%, transparent) 162px, transparent 589px)',
    subtitle: 'Turning social content into monetized blog posts',
    tagAccentClassName: AI_TAG_ACCENT,
    tagClassName: AI_TAG_GLASS,
    tags: ['---', '---'],
    title: 'Fiverr AI Tool',
    tone: 'light',
  },
] as const satisfies readonly CaseStudy[];
