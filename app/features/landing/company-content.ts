import { BOOK_CALL_URL } from '@/shared/site';
import type { OutcomeStat } from '@/shared/site/outcome-stats';

const IMAGES = '/images/about';

export const COMPANY_HERO = {
  flagLogo: `${IMAGES}/flag-logo.webp`,
  title: 'About Us',
} as const;

export const COMPANY_INTRO = {
  label: 'Who we are',
  lines: [
    { text: 'We’re an AI-driven engineering partner ' },
    { muted: true, text: 'helping businesses build and scale intelligent software, ' },
    { text: 'backed by deep expertise in ' },
    { accent: true, text: 'healthcare, real estate, education and other industries.' },
  ],
  primaryCta: { href: '#cta', label: 'Book a discovery call' },
  secondaryCta: { href: '#story', label: 'Our story' },
} as const;

export const COMPANY_CTA = {
  action: { href: BOOK_CALL_URL, label: 'Let’s talk' },
  description: 'Or looking to build something?',
  title: 'Have a project in mind?',
} as const;

export const COMPANY_STATS_COPY = {
  accent: 'Measurable Outcomes',
  id: 'company-outcomes',
  lead: 'Engineering Partner,',
} as const;

export const COMPANY_STATS: readonly OutcomeStat[] = [
  {
    accent: 'violet',
    chart: 'area',
    chartLabel: 'Line chart rising steadily from left to right and levelling off.',
    label: 'Successful projects delivered',
    title: 'Projects',
    value: 50,
  },
  {
    accent: 'blue',
    chart: 'wave',
    chartLabel: 'Wave chart that dips, climbs to a peak in the middle, then falls away.',
    label: 'Years of engineering experience',
    title: 'Experience',
    value: 9,
  },
  {
    accent: 'orange',
    chart: 'curve',
    chartLabel: 'Curve chart that starts flat and rises steeply toward the right.',
    label: 'Raised by our clients',
    prefix: '$',
    suffix: 'M',
    title: 'Funding',
    value: 50,
  },
  {
    accent: 'magenta',
    chart: 'bars',
    chartLabel: 'Bar chart of nine bars growing taller from left to right.',
    label: 'HealthTech products shipped',
    title: 'HealthTech',
    value: 15,
  },
  {
    accent: 'violet',
    chart: 'area',
    chartLabel: 'Line chart rising steadily from left to right and levelling off.',
    label: 'Patients served annually',
    suffix: 'K',
    title: 'Patients',
    value: 100,
  },
];

export const VALUES_COPY = {
  accent: 'culture and values',
  lead: 'Our',
  rows: [
    {
      label: 'Mission',
      text: 'To be the world’s leading technology solutions provider by developing innovative software solutions and meeting the needs of our growing clients with the utmost quality.',
    },
    {
      label: 'Vision',
      text: 'To solve the world’s complex business problems using the power of technology.',
    },
  ],
} as const;

export type ValueIcon = 'star' | 'flame' | 'circles' | 'bulb';

export interface CompanyValue {
  icon: ValueIcon;
  text: string;
  title: string;
}

export const COMPANY_VALUES: readonly CompanyValue[] = [
  {
    icon: 'star',
    text: 'We meet expectations and go the extra mile to maintain reliability.',
    title: 'Excellence',
  },
  {
    icon: 'flame',
    text: 'We are driven by deep enthusiasm for technology in today’s landscape.',
    title: 'Passion',
  },
  {
    icon: 'circles',
    text: 'Our strength lies in a rich mix of clients across diverse geographies and industries.',
    title: 'Diversity',
  },
  {
    icon: 'bulb',
    text: 'We craft unique solutions that solve problems and leave a lasting impact.',
    title: 'Innovation',
  },
];

export const ENGAGEMENT_COPY = {
  accent: 'models',
  lead: 'Engagement',
  models: [
    {
      text: 'Best for projects with clearly defined requirements, deliverables, and budgets.',
      title: 'Fixed Cost',
    },
    {
      text: 'Best for businesses that need additional developers to work alongside their existing team.',
      title: 'Staff Augmentation',
    },
    {
      text: 'Best for projects where requirements evolve and development priorities may change along the way.',
      title: 'Time & Material',
    },
  ],
} as const;
