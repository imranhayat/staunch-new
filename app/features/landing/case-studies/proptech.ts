import { CLIENT_LOGOS } from '@/shared/site/logos';

import type { CaseStudy } from '../industry-types';
import { AI_TAG_ACCENT, AI_TAG_GLASS, BEHANCE_CASE_STUDY_URLS, svgLogo } from './helpers';

export const PROPTECH_CASE_STUDIES = [
  {
    bgClassName:
      'md:inset-auto md:top-[-175px] md:left-[-292px] md:h-[1002px] md:w-[1780px] md:max-w-none',
    bgHeight: 941,
    bgSrc: '/images/landing/case-instashowing-bg.webp',
    bgWidth: 1672,
    description:
      'We built a centralized platform for booking property showings, coordinating appointments, and managing offers, all in one place.',
    href: BEHANCE_CASE_STUDY_URLS.instashowing,
    id: 'instashowing',
    industry: 'Proptech',
    overlayGradient:
      'linear-gradient(66.5deg, color-mix(in srgb, var(--color-site-case-instashowing) 90%, transparent) 418px, transparent 916px)',
    logo: svgLogo('Instashowing', CLIENT_LOGOS.instashowing, 139),
    subtitle: 'From Showing Chaos to Seamless Scheduling',
    tagAccentClassName: 'bg-site-tag-instashowing-accent',
    tagClassName: 'bg-site-tag-instashowing text-fg-inverse',
    tags: ['Real-Time Market Visibility'],
    title: 'Instashowing',
    tone: 'light',
  },
  {
    bgHeight: 992,
    bgSrc: '/images/landing/case-homebldr-bg.webp',
    bgWidth: 1586,
    description:
      'Helping real estate investors uncover renovation potential, evaluate rental returns, and compare opportunities with AI-powered property analysis.',
    href: BEHANCE_CASE_STUDY_URLS.homebldr,
    id: 'homebldr',
    industry: 'Proptech',
    overlayClassName: 'from-site-case-homebldr/50 to-[45%]',
    logo: { alt: 'Homebldr', height: 36, src: '/images/landing/logo-homebldr.png', width: 129 },
    subtitle: 'From Property Data to Smarter Investments',
    tagAccentClassName: 'bg-site-tag-homebldr-accent',
    tagClassName: 'bg-site-tag-homebldr text-fg-inverse',
    tags: ['30,000+ Active Users', '1M+ Listings'],
    title: 'Homebldr',
    tone: 'dark',
  },
  {
    bgClassName: 'md:inset-auto md:top-[-27px] md:left-0 md:h-[879px] md:w-full',
    bgHeight: 1024,
    bgSrc: '/images/ai/case-repairpricer-bg.webp',
    bgWidth: 1536,
    description:
      'A platform simplifying repair estimation with localized pricing, powered by a custom-trained model built on 400,000+ inspection reports.',
    href: BEHANCE_CASE_STUDY_URLS.repairpricer,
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
    tagAccentClassName: AI_TAG_ACCENT,
    tagClassName: AI_TAG_GLASS,
    tags: ['Home Inspection', 'Smarter Negotiation'],
    title: 'Resolve by Repair Pricer',
    tone: 'light',
  },
] as const satisfies readonly CaseStudy[];
