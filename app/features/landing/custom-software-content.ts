import { BOOK_CALL_URL } from '@/shared/site';
import type { CaseStat } from '@/shared/site/case-study';

export const CUSTOM_SOFTWARE_HERO_COPY = {
  description:
    'When existing tools can’t keep up with your workflows, teams, or business goals, we build custom software that fits the way you operate.',
  primaryCta: { href: BOOK_CALL_URL, label: 'Discuss Your Project' },
  secondaryCta: { href: '#custom-software-cases', label: 'Explore Our Work' },
  titleLines: ['Software built around your business.', 'Not the other way around.'],
} as const;

export const CUSTOM_SOFTWARE_HERO_STATS = {
  platforms: { caption: '9+ years of expertise', title: '35+ Platforms Built' },
  raised: { accent: '+', caption: 'Raised by Clients', value: '$50M' },
} as const;

export const CUSTOM_SOFTWARE_STATS: readonly CaseStat[] = [
  { accent: '+', caption: 'years of expertise', value: '9' },
  { accent: '+', caption: 'Platforms Built', value: '35' },
  { accent: '+', caption: 'Raised by Clients', value: '$50M' },
];

export const CUSTOM_SOFTWARE_CTA = {
  action: { href: BOOK_CALL_URL, label: 'Book a Call' },
  title: 'Outgrown your existing software? Let’s build what comes next.',
} as const;

export const CUSTOM_SOFTWARE_CASES_COPY = {
  allCta: { label: 'View All Case Studies' },
  id: 'custom-software-cases',
  primaryCta: { href: BOOK_CALL_URL, label: 'Discuss Your Project' },
  title: 'Products We Have Delivered',
} as const;

export const CUSTOM_SOFTWARE_ENGAGEMENT = {
  accent: 'Fits Your Needs',
  lead: 'Pick the Model that',
} as const;
