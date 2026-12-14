import { BOOK_CALL_URL } from '@/shared/site';
import { CLIENT_LOGOS } from '@/shared/site/logos';

import type { CaseStudy } from './industry-types';

export const AI_CASES_COPY = {
  description:
    'Explore how we apply AI to solve real business problems, build smarter software products, and deliver measurable results across industries.',
  title: 'Engineering AI for Real-World Impact',
} as const;

const TAG_ACCENT = 'bg-site-brand/80';
const TAG_GLASS = 'bg-site-bg-dark/20 text-fg-inverse';

/*
 * Each wash is the design's diagonal gradient, stop positions already adjusted for the 1.45x scale
 * the wash layer rests at once it has grown in.
 */
export const AI_CASES: readonly CaseStudy[] = [
  {
    bgClassName: 'md:object-left',
    bgHeight: 972,
    bgSrc: '/images/ai/case-backops-bg.webp',
    bgWidth: 1618,
    description:
      'An AI-powered platform helping logistics, manufacturing, and distribution businesses automate shipment management, carrier coordination, claims processing, and streamline supply chain management.',
    href: BOOK_CALL_URL,
    blurClassName:
      'backdrop-blur-[1.5px] mask-[linear-gradient(48.2deg,black_600px,transparent_950px)]',
    id: 'backops',
    contentClassName: 'md:max-w-[494px]',
    industry: 'AI-Powered Supply Chain',
    logo: {
      alt: 'BackOps',
      className: 'mt-[11px] ml-[6px]',
      height: 25.1,
      src: CLIENT_LOGOS.backops.src,
      width: 108,
    },
    overlayGradient:
      'linear-gradient(48.2deg, var(--color-site-ai-wash-backops) 187px, transparent 681px)',
    subtitle: 'Intelligent Supply Chain Automation',
    tagAccentClassName: TAG_ACCENT,
    tagClassName: TAG_GLASS,
    tags: ['Autonomous Operations'],
    title: 'BackOps',
    tone: 'light',
  },
  {
    bgClassName: 'md:inset-auto md:top-0 md:left-[-218px] md:h-[864px] md:w-[1536px] md:max-w-none',
    bgHeight: 941,
    bgSrc: '/images/ai/case-writenow-bg.webp',
    bgWidth: 1672,
    description:
      'A platform simplifying insurance reporting, generating carrier-ready GLRs from inspection photos and claim documents in just 4 minutes.',
    href: BOOK_CALL_URL,
    blurClassName:
      'backdrop-blur-[2.5px] mask-[linear-gradient(58.4deg,black_200px,transparent_700px)]',
    id: 'writenow',
    contentClassName: 'md:max-w-[442px]',
    // The design shows "---" placeholders for all three tags.
    industry: '---',
    logo: { alt: 'Write Now', height: 45.4, src: CLIENT_LOGOS.writenow.src, width: 93.2 },
    overlayGradient:
      'linear-gradient(58.4deg, var(--color-site-ai-wash-writenow) 48px, transparent 575px)',
    subtitle: 'From property inspections to carrier-ready reports',
    tagAccentClassName: TAG_ACCENT,
    tagClassName: TAG_GLASS,
    tags: ['---', '---'],
    title: 'Write Now AI',
    tone: 'light',
  },
  {
    bgClassName: 'md:inset-auto md:top-[-27px] md:left-0 md:h-[879px] md:w-full',
    bgHeight: 1024,
    bgSrc: '/images/ai/case-repairpricer-bg.webp',
    bgWidth: 1536,
    description:
      'A platform simplifying repair estimation with localized pricing, powered by a custom-trained model built on 400,000+ inspection reports.',
    href: BOOK_CALL_URL,
    id: 'repairpricer',
    contentClassName: 'md:max-w-[536px]',
    industry: 'Proptech',
    logo: {
      alt: 'Repair Pricer',
      height: CLIENT_LOGOS.repairpricerLockup.height,
      src: CLIENT_LOGOS.repairpricerLockup.src,
      width: CLIENT_LOGOS.repairpricerLockup.width,
    },
    overlayGradient:
      'linear-gradient(35.3deg, var(--color-site-ai-wash-slate) 228px, transparent 833px)',
    subtitle: 'Turning home inspections into actionable repair estimates',
    tagAccentClassName: TAG_ACCENT,
    tagClassName: TAG_GLASS,
    tags: ['Home Inspection', 'Smarter Negotiation'],
    title: 'Resolve by Repair Pricer',
    tone: 'light',
  },
  {
    bgClassName: 'md:max-[1299px]:object-cover min-[1300px]:object-fill',
    bgHeight: 716,
    bgSrc: '/images/ai/case-fiverr-bg.webp',
    bgWidth: 1190,
    description:
      'A platform simplifying content monetization, transforming daily social posts into affiliate-linked blog articles with automated publishing.',
    href: BOOK_CALL_URL,
    blurClassName:
      'backdrop-blur-[1.5px] mask-[linear-gradient(to_top,black_150px,transparent_500px)]',
    id: 'fiverr',
    contentClassName: 'md:max-w-[452px]',
    // The design shows "---" placeholders for all three tags.
    industry: '---',
    logo: {
      alt: 'Fiverr',
      className: 'mt-[9.5px] ml-4 opacity-80',
      height: 41.5,
      src: CLIENT_LOGOS.fiverrWhite.src,
      width: 128.2,
    },
    overlayGradient:
      'linear-gradient(54.7deg, color-mix(in srgb, var(--color-site-ai-wash-slate) 50%, transparent) 162px, transparent 589px)',
    subtitle: 'Turning social content into monetized blog posts',
    tagAccentClassName: TAG_ACCENT,
    tagClassName: TAG_GLASS,
    tags: ['---', '---'],
    title: 'Fiverr AI Tool',
    tone: 'light',
  },
];
