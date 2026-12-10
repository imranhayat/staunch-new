import { BOOK_CALL_URL } from '@/shared/site';

import type { CaseStudy } from './industry-types';

const CASE_STUDY_HREF = BOOK_CALL_URL;

export const INDUSTRY_CTAS = {
  book: { href: BOOK_CALL_URL, label: 'Book a call' },
  learn: { href: '#featured', label: 'Learn more' },
} as const;

export const CASE_STUDY_CTA_LABEL = 'View case study';

export const HEALTHTECH_COPY = {
  description:
    'From telehealth and GLP-1/HRT programmes to chronic care and pharmacy marketplaces, we engineer the software that powers modern healthcare businesses. With compliance built into the product from day one.',
  title: 'Healthtech',
} as const;

export const PROPTECH_COPY = {
  description: [
    'Showing platforms, brokerage tools, investment analysis engines,',
    'we design and ship the products proptech companies bet their growth on.',
  ],
  title: 'Proptech',
} as const;

export const EDTECH_COPY = {
  description:
    'Learners, instructors and institutions in one system, with progress, assessment and records that have to reconcile. Built to the same standard as the regulated work.',
  title: 'Edtech',
} as const;

export const SAFEGUARDS = {
  pills: [
    { icon: 'audit', label: 'Audit logging', size: 'xs' },
    { icon: 'baas', label: 'BAAs', size: 'sm' },
    { icon: 'hipaa', label: 'HIPPA Compliance', size: 'md' },
    { icon: 'lock', label: 'Encryption', size: 'lg' },
    { icon: 'sign', label: 'Countersigned', size: 'md' },
    { icon: 'role', label: 'Role-based access', size: 'sm' },
    { icon: 'shield', label: 'Security review', size: 'xs' },
  ],
  title: ['Built-in', 'safeguards.', 'Ready for', 'review.'],
} as const;

export const HEALTHTECH_CARDS = {
  network: 'Simplify HRT care and prescription routing.',
  stethoscope: 'Keep care connected between visits.',
  tablet: 'Build and manage telehealth solutions end to end.',
} as const;

export const PROPTECH_CARDS = {
  keys: 'Keep listings synced as your platform grows.',
  network: 'Turn scattered leads into a clear sales pipeline.',
  showings: {
    description:
      'Self-service booking, instant confirmations, real-time availability, automated reminders',
    title: 'Automate showings, from booking to reminders.',
  },
} as const;

export const EDTECH_CARDS = {
  courseware: {
    description:
      'Progress, assessment and completion that reconcile across learner, instructor and institution — so a transcript and a dashboard never disagree.',
    title: 'Courseware that reports honestly',
  },
  institution: {
    description:
      'LTI launches, roster and grade sync, single sign-on. Nobody replaces their student information system to try your product.',
    title: 'Plugs into what the institution already runs',
  },
} as const;

export const HEALTHTECH_CASES: readonly CaseStudy[] = [
  {
    bgHeight: 941,
    bgSrc: '/images/landing/case-bliv-bg.webp',
    bgWidth: 1671,
    description:
      'Automated clinical intake, intelligent provider matching, multistate pharmacy fulfillment, and a seamless patient portal.',
    href: CASE_STUDY_HREF,
    id: 'bliv',
    industry: 'Healthtech',
    overlayGradient:
      'linear-gradient(63.4deg, var(--color-site-wash-bliv) 192px, transparent 944px)',
    logo: {
      alt: 'Bliv',
      className: '-mt-[0.7px]',
      height: 62,
      src: '/images/landing/logo-bliv.webp',
      width: 98,
    },
    subtitle: 'GLP-1 & obesity care platform',
    tagAccentClassName: 'bg-site-brand',
    tagClassName: 'bg-site-tag-bliv text-site-brand',
    tags: ['7-Figure Monthly Sales', '50+ Care Providers'],
    title: 'Bliv',
    tone: 'light',
  },
  {
    bgClassName:
      'md:inset-auto md:top-[-8px] md:left-[-14px] md:h-[833px] md:w-[1332px] md:max-w-none',
    bgHeight: 992,
    bgSrc: '/images/landing/case-sonarrx-bg.webp',
    bgWidth: 1586,
    description:
      'SonarRx provides clinics with unified pricing analytics, automated financial reporting, and end-to-end cost visibility in one central platform.',
    href: CASE_STUDY_HREF,
    id: 'sonarrx',
    industry: 'Healthtech',
    overlayGradient:
      'linear-gradient(63.4deg, var(--color-site-wash-sonarrx) 295px, transparent 855px)',
    logo: {
      alt: 'SonarRx',
      className: 'md:mt-3 md:ml-3',
      height: 38,
      src: '/images/landing/logo-sonarrx.png',
      width: 163,
    },
    subtitle: 'Specialty Pharmacy & Financial Visibility',
    tagAccentClassName: 'bg-site-tag-sonarrx-accent',
    tagClassName: 'bg-site-tag-sonarrx text-fg-inverse',
    tags: ['Real-Time Market Visibility'],
    title: 'SonarRx',
    tone: 'light',
  },
  {
    bgClassName: 'md:inset-auto md:top-[-83px] md:left-0 md:h-[992px] md:w-[1763px] md:max-w-none',
    bgHeight: 1350,
    bgSrc: '/images/landing/case-saferhealth-bg.webp',
    bgWidth: 2400,
    description:
      'A multi-tenant pharmacy platform covering patient onboarding, prescriptions, treatment plans, and order fulfillment.',
    href: CASE_STUDY_HREF,
    id: 'saferhealth',
    industry: 'Healthtech',
    overlayGradient:
      'linear-gradient(64.9deg, var(--color-site-wash-saferhealth) 382px, transparent 739px)',
    logo: {
      alt: 'Safer Health',
      height: 37,
      src: '/images/landing/logo-saferhealth.png',
      width: 202,
    },
    subtitle: 'Pharmacy partner',
    tagAccentClassName: 'bg-site-tag-saferhealth-accent',
    tagClassName: 'bg-site-tag-saferhealth text-fg-inverse',
    tags: ['Increased Pharmacy Sales'],
    title: 'Safer Health',
    tone: 'light',
  },
];

export const PROPTECH_CASES: readonly CaseStudy[] = [
  {
    bgClassName:
      'md:inset-auto md:top-[-175px] md:left-[-292px] md:h-[1002px] md:w-[1780px] md:max-w-none',
    bgHeight: 941,
    bgSrc: '/images/landing/case-instashowing-bg.webp',
    bgWidth: 1672,
    description:
      'We built a centralized platform for booking property showings, coordinating appointments, and managing offers, all in one place.',
    href: CASE_STUDY_HREF,
    id: 'instashowing',
    industry: 'Proptech',
    overlayGradient:
      'linear-gradient(66.5deg, color-mix(in srgb, var(--color-site-case-instashowing) 90%, transparent) 418px, transparent 916px)',
    logo: {
      alt: 'Instashowing',
      height: 36,
      src: '/images/landing/logo-instashowing.webp',
      width: 139,
    },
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
    href: CASE_STUDY_HREF,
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
];

export const EDTECH_CASES: readonly CaseStudy[] = [
  {
    art: 'ribbons',
    bgClassName:
      'md:inset-auto md:top-[96px] md:left-[383px] md:h-[765px] md:w-[981px] md:max-w-none',
    bgHeight: 1107,
    bgSrc: '/images/landing/case-stellargre-phone.webp',
    bgWidth: 1421,
    description:
      'Engineered a digital learning experience that brings structured preparation, realistic practice, and performance insights together to help students prepare more effectively.',
    href: CASE_STUDY_HREF,
    id: 'stellargre',
    overlayGradient:
      'linear-gradient(63.4deg, var(--color-site-surface-stellar) 530px, transparent 987px)',
    surfaceClassName: 'bg-site-surface-stellar',
    industry: 'Edtech',
    logo: { alt: 'StellarGRE', height: 33, src: '/images/landing/logo-stellargre.png', width: 303 },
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
    href: CASE_STUDY_HREF,
    id: 'scholarden',
    industry: 'Edtech',
    overlayGradient:
      'linear-gradient(63.4deg, var(--color-site-case-scholarden) 500px, transparent 1075px)',
    logo: {
      alt: 'ScholarDen',
      height: 36,
      src: '/images/landing/logo-scholarden.webp',
      width: 203,
    },
    subtitle: 'Simplifying the Path to International Education',
    tagAccentClassName: 'bg-site-tag-scholarden-accent',
    tagClassName: 'bg-site-tag-scholarden text-site-text-dark',
    tags: ['Test Preparation', 'Higher Education Consultancy'],
    title: 'ScholarDen',
    tone: 'dark',
  },
];
