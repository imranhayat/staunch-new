import { BOOK_CALL_URL } from '@/shared/site';

import { pickCaseStudies } from './case-studies';

export const INDUSTRY_CTAS = {
  book: { href: BOOK_CALL_URL, label: 'Book a call' },
  /** Each home section links to its own industry page, `/industries/<section id>`. */
  learn: { label: 'Learn more' },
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
  description: [
    'Learners, instructors and institutions in one system, with progress, assessment and records that have to reconcile.',
    'Built to the same standard as the regulated work.',
  ],
  title: 'Edtech',
} as const;

export const SAFEGUARDS = {
  pills: [
    { icon: 'audit', label: 'Audit logging', size: 'xs' },
    { icon: 'baas', label: 'BAAs', size: 'sm' },
    { icon: 'hipaa', label: 'HIPAA Compliance', size: 'md' },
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
      'Progress, assessment and completion that reconcile across learner, instructor and institution, so a transcript and a dashboard never disagree.',
    title: 'Courseware that reports honestly',
  },
  institution: {
    description:
      'We build AI-powered test prep platforms with adaptive practice, intelligent feedback, automated grading, and performance insights that help students prepare more effectively.',
    title: 'Plugs into what the institution already runs',
  },
} as const;

export const HEALTHTECH_CASES = pickCaseStudies(['bliv', 'karpa', 'saferhealth', 'sparrowell']);

export const PROPTECH_CASES = pickCaseStudies(['instashowing', 'homebldr', 'repairpricer']);

export const EDTECH_CASES = pickCaseStudies(['stellargre', 'scholarden']);
