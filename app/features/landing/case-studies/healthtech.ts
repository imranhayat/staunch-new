import { CLIENT_LOGOS } from '@/shared/site/logos';

import type { CaseStudy } from '../industry-types';
import { CASE_STUDY_PAGE_PATHS, svgLogo } from './helpers';

export const HEALTHTECH_CASE_STUDIES = [
  {
    bgHeight: 941,
    bgSrc: '/images/landing/case-bliv-bg.webp',
    bgWidth: 1671,
    mobileBgClassName:
      'max-md:inset-x-0 max-md:inset-y-auto max-md:top-0 max-md:h-110 max-md:mask-b-from-60% max-md:object-[62%_50%]',
    description:
      'Automated clinical intake, intelligent provider matching, multistate pharmacy fulfillment, and a seamless patient portal.',
    href: CASE_STUDY_PAGE_PATHS.bliv,
    id: 'bliv',
    industry: 'Healthtech',
    overlayGradient: 'linear-gradient(63.4deg, var(--color-info-750) 192px, transparent 944px)',
    logo: { ...svgLogo('Bliv', CLIENT_LOGOS.bliv, 90), className: 'mt-1.5 ml-1' },
    subtitle: 'GLP-1 & obesity care platform',
    tagAccentClassName: 'bg-primary',
    tagClassName: 'bg-white-a20 text-fg-inverse backdrop-blur-md',
    tags: ['7-Figure Monthly Sales', '50+ Care Providers'],
    title: 'Bliv',
    tone: 'light',
  },
  {
    bgClassName: 'md:inset-auto md:-top-5 md:-left-21 md:h-219 md:w-364 md:max-w-none',
    bgHeight: 961,
    bgSrc: '/images/landing/case-karpa-bg.webp',
    bgWidth: 1600,
    description:
      'A customizable healthcare platform empowering businesses to launch their own telehealth brands with connected patient, provider, prescription, and pharmacy workflows.',
    ctaVariant: 'primary',
    href: CASE_STUDY_PAGE_PATHS.karpa,
    id: 'karpa',
    industry: 'White-Label Telehealth Solution',
    logo: svgLogo('Karpa', CLIENT_LOGOS.karpa, 180),
    subtitle: 'Branded Telehealth Infrastructure',
    tagAccentClassName: 'bg-primary-450',
    tagClassName: 'bg-info-550 text-fg-inverse',
    tags: ['End-to-End Operations'],
    title: 'Karpa Health',
    tone: 'dark',
  },
  {
    bgClassName: 'md:inset-auto md:-top-21 md:left-0 md:h-248 md:w-441 md:max-w-none',
    bgHeight: 1350,
    bgSrc: '/images/landing/case-saferhealth-bg.webp',
    bgWidth: 2400,
    description:
      'A multi-tenant pharmacy platform covering patient onboarding, prescriptions, treatment plans, and order fulfillment.',
    href: CASE_STUDY_PAGE_PATHS.saferhealth,
    id: 'saferhealth',
    industry: 'Healthtech',
    overlayGradient:
      'linear-gradient(64.9deg, var(--color-info-1650-a90) 382px, transparent 739px)',
    logo: svgLogo('Safer Health', CLIENT_LOGOS.saferhealthReverse, 206),
    subtitle: 'Pharmacy partner',
    tagAccentClassName: 'bg-primary',
    tagClassName: 'bg-neutral-850 text-fg-inverse',
    tags: ['Increased Pharmacy Sales'],
    title: 'Safer Health',
    tone: 'light',
  },
  {
    bgClassName: 'md:inset-auto md:-top-11 md:left-0 md:h-228 md:w-330 md:max-w-none',
    bgHeight: 1043,
    bgSrc: '/images/landing/case-sparrowell-bg.webp',
    bgWidth: 1508,
    description:
      'Chronic care management, centralized records & real patient communication. All HIPAA compliant.',
    href: CASE_STUDY_PAGE_PATHS.sparrowell,
    id: 'sparrowell',
    industry: 'Healthtech',
    logo: svgLogo('Sparrowell', CLIENT_LOGOS.sparrowell, 202),
    overlayGradient:
      'linear-gradient(63deg, color-mix(in srgb, var(--color-neutral-1500) 45%, transparent) 190px, transparent 760px)',
    subtitle: 'Chronic Care Management (CCM) & Value-Based Care',
    tagAccentClassName: 'bg-primary',
    tagClassName: 'bg-white-a20 text-fg-inverse backdrop-blur-md',
    tags: ['30,000+ Patients Managed Yearly', '100+ Location'],
    title: 'Sparrowell',
    tone: 'light',
  },
] as const satisfies readonly CaseStudy[];
