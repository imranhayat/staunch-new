import { BOOK_CALL_URL } from '@/shared/site';

import { PROPTECH_CASES } from './industry-content';
import type { CaseStudy, ServePanel } from './industry-types';

const IMAGES = '/images/proptech';

export const PROPTECH_HERO_COPY = {
  map: {
    art: `${IMAGES}/hero-map.svg`,
    moon: `${IMAGES}/hero-moon.svg`,
  },
  description:
    'Showing platforms, brokerage tools, investment analysis engines, we design and ship the products proptech companies bet their growth on.',
  primaryCta: { href: BOOK_CALL_URL, label: 'Book a Discovery call' },
  secondaryCta: { href: '#proptech-case-studies', label: 'View our work' },
  title: 'We build the software behind modern real estate',
} as const;

/** Solution pins on the hero map: the id of a solution below, and where the pin sits (percent of the map layer). */
export const PROPTECH_MAP_PINS = [
  { id: 'showing', x: 16, y: 20 },
  { id: 'mls', x: 66, y: 10 },
  { id: 'crm', x: 48, y: 38 },
  { id: 'investment', x: 86, y: 42 },
  { id: 'appraisals', x: 28, y: 70 },
  { id: 'property', x: 70, y: 74 },
] as const;

/** The Proptech page tells the same three stories with its own copy. */
const PAGE_CASE_OVERRIDES: Record<string, Partial<CaseStudy>> = {
  homebldr: { tags: ['30,000+ Active Users', '100+ Countries'] },
  repairpricer: {
    description:
      'Simplifying repair cost estimation with itemized pricing and location-specific insights, helping buyers and agents negotiate with confidence.',
    subtitle: 'From Inspection Reports to Clear Repair Estimates',
    title: 'Repair Pricer',
  },
};

export const PROPTECH_PAGE_CASES: readonly CaseStudy[] = PROPTECH_CASES.map((study) => ({
  ...study,
  ...PAGE_CASE_OVERRIDES[study.id],
}));

export const PROPTECH_CASES_COPY = {
  eyebrow: 'Case Studies',
  title: 'Transforming Real Estate Through Smarter Digital Solutions',
} as const;

export type SolutionGlow = 'cyan' | 'gold' | 'green' | 'lilac' | 'orange' | 'violet';

export interface Solution {
  /** Revealed when the tile is hovered or focused. */
  description: string;
  /** Tint of the two soft glows behind the tile. */
  glows: readonly [SolutionGlow, SolutionGlow];
  icon: SolutionIcon;
  id: string;
  /** Tile width within the three-column grid (desktop). */
  span: 'full' | 'third' | 'twoThirds';
  title: string;
}

/** Picture and its natural size, so the browser reserves the space before it loads. */
export interface SolutionIcon {
  height: number;
  src: string;
  width: number;
}

const ICON_SIZE = {
  analytics: [81, 81],
  appraisals: [81, 78],
  brokerage: [76, 80],
  crm: [72, 72],
  documents: [77, 82],
  investment: [79, 76],
  mls: [79, 81],
  mortgage: [75, 82],
  property: [82, 81],
  showing: [77, 80],
} as const;

const icon = (name: keyof typeof ICON_SIZE): SolutionIcon => {
  const [width, height] = ICON_SIZE[name];

  return { height, src: `${IMAGES}/solutions/${name}.svg`, width };
};

/** Grid order follows the design: rows of 3, then 2, then 3, then 2 tiles. */
export const PROPTECH_SOLUTIONS: readonly Solution[] = [
  {
    description:
      'Self-service booking, instant confirmations, real-time availability, automated reminders; no more no-shows, double bookings, or deals lost to manual follow-up. Built to handle high-volume showings without adding staff.',
    glows: ['green', 'green'],
    icon: icon('showing'),
    id: 'showing',
    span: 'third',
    title: 'Showing & Booking Apps',
  },
  {
    description:
      'Turn scattered leads into a pipeline you can act on. Custom CRM workflows built around how your agents actually sell, not a generic sales template.',
    glows: ['violet', 'orange'],
    icon: icon('crm'),
    id: 'crm',
    span: 'third',
    title: 'Real estate CRM',
  },
  {
    description:
      'Launch listing platforms that sync cleanly with MLS feeds and stay fast at scale. Built on data architecture that holds up as your listing volume grows.',
    glows: ['cyan', 'cyan'],
    icon: icon('mls'),
    id: 'mls',
    span: 'third',
    title: 'MLS & listing platforms',
  },
  {
    description:
      'Give buyers instant answers on monthly payments, amortization, and affordability before they ever talk to a lender. Built to plug into your listing or CRM platform, not run as a disconnected tool.',
    glows: ['lilac', 'lilac'],
    icon: icon('mortgage'),
    id: 'mortgage',
    span: 'twoThirds',
    title: 'Mortgage Calculator Apps',
  },
  {
    description:
      'Unify lead management, agent performance tracking, and commission visibility in one platform. Clean audit trails and automated onboarding built in from day one.',
    glows: ['gold', 'green'],
    icon: icon('brokerage'),
    id: 'brokerage',
    span: 'third',
    title: 'Brokerage software',
  },
  {
    description:
      'Deal analysis, renovation cost modeling, and ROI projections in one workflow instead of three spreadsheets. Move fast on good deals and trust the numbers before you commit.',
    glows: ['cyan', 'cyan'],
    icon: icon('investment'),
    id: 'investment',
    span: 'third',
    title: 'Investment Analysis',
  },
  {
    description:
      'Field-ready inspection platforms with AI-assisted image analysis, accurate even under real-world time pressure. One trusted number for repair costs, so negotiations don’t stall and closings don’t slip.',
    glows: ['green', 'green'],
    icon: icon('appraisals'),
    id: 'appraisals',
    span: 'third',
    title: 'Appraisals & Inspections',
  },
  {
    description:
      'Consolidate portfolio visibility, lease terms, and renewal tracking into one system. Automate the manual parts of lease administration so your team manages properties, not spreadsheets.',
    glows: ['violet', 'orange'],
    icon: icon('property'),
    id: 'property',
    span: 'third',
    title: 'Property & lease management',
  },
  {
    description:
      'Cut manual errors and compliance risk out of contract workflows. Secure, centralized documentation across every stage of a transaction.',
    glows: ['gold', 'green'],
    icon: icon('documents'),
    id: 'documents',
    span: 'third',
    title: 'Document & transaction management',
  },
  {
    description:
      'Turn property and portfolio data into forecasts you can act on. Custom dashboards built on your data, not a one-size-fits-all reporting tool.',
    glows: ['lilac', 'lilac'],
    icon: icon('analytics'),
    id: 'analytics',
    span: 'twoThirds',
    title: 'Real estate analytics & dashboards',
  },
];

export const PROPTECH_SOLUTIONS_COPY = {
  eyebrow: 'What we build',
  description: 'Recognized by leading platforms across the software development industry.',
  title: 'PropTech Solutions We Build',
} as const;

const serve = (name: string, alt: string, height = 1133, width = 1700) => ({
  alt,
  photo: { height, src: `${IMAGES}/serve/${name}.webp`, width },
});

export const PROPTECH_SERVE_COPY = {
  description:
    'Built for the businesses shaping real estate. Every real estate business has different workflows. We build the technology to fit yours.',
  listLabel: 'Who we serve',
  title: 'Who We Serve',
} as const;

export const PROPTECH_SERVE_PANELS: readonly ServePanel[] = [
  {
    ...serve('agencies', 'Real estate agent smiling at a laptop'),
    description:
      'Property listing platforms, showing management, offer workflows, and agent tools.',
    id: 'agencies',
    label: 'Agencies',
    title: 'Brokerages & Agencies',
  },
  {
    ...serve(
      'managers',
      'Two property professionals reviewing a laptop outside a glass office building',
    ),
    description: 'Tenant portals, maintenance workflows, rent management, and property operations.',
    id: 'managers',
    label: 'Property Managers',
    title: 'Property Managers & Operators',
  },
  {
    ...serve('investment', 'Investor reviewing a property', 488, 752),
    // Cropped from the right so both heads stay whole; on a narrow desktop the man facing the camera is centred.
    photoClassName: 'object-left 900:max-xl:object-[72%_center]',
    description:
      'Investment analysis, deal evaluation, renovation estimates, and financing workflows.',
    id: 'investment',
    label: 'Investment',
    title: 'Investors & Investment Firms',
  },
  {
    ...serve('developers', 'Developer in a hard hat on a building site', 1011),
    description:
      'Project coordination, progress tracking, and connected property development tools.',
    id: 'developers',
    label: 'Developers',
    title: 'Developers & Construction Businesses',
  },
  {
    ...serve('startups', 'Startup founder working on a laptop'),
    description:
      'MVP development, platform modernization, integrations, and scalable product engineering.',
    id: 'startups',
    label: 'Startups & SaaS',
    title: 'PropTech Startups & SaaS Companies',
  },
];
