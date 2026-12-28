import { cn } from '@/shared/lib/utils';

import { blivImage as img } from './bliv-image';
import { BLIV_SOLUTION } from './bliv-solution';
import { HERO_PICTURE_BLIV, HERO_WASH_BLIV } from './hero-picture';
import { caseVideo } from './images';
import { RELATED_CASES } from './related';
import type { CaseStudyContent } from './types';

export const BLIV: CaseStudyContent = {
  accentClassName: 'text-brand-bliv',
  challenge: {
    frame: 'landscape',
    intro:
      "Bliv's existing workflows created friction across patient onboarding, provider coordination, and prescription management.",
    kind: 'rows',
    rows: [
      {
        body: 'Third-party forms caused patient drop-offs and data errors.',
        image: img(
          'challenge-1',
          736,
          981,
          'Provider reviewing intake paperwork with a patient',
          '50% 16%',
        ),
        lead: 'Clunky intake forms:',
      },
      {
        body: 'Manual provider matching resulted in delays.',
        image: img('challenge-2', 1024, 1024, 'Provider reviewing documents', '50% 60%'),
        lead: 'Manual patient assignments:',
      },
      {
        body: 'Multiple apps created confusion and missed context.',
        image: img(
          'challenge-3',
          735,
          894,
          'Provider taking notes on a clipboard during a visit',
          '50% 55%',
        ),
        lead: 'Fragmented provider workflows:',
      },
      {
        body: 'Manual tracking created legal and security vulnerabilities.',
        image: img(
          'challenge-4',
          1024,
          1024,
          'Compliance checklist beside a RiskIQ folder',
          '50% 55%',
        ),
        lead: 'Compliance risks:',
      },
      {
        body: 'Prescriptions required manual tracking and follow-ups.',
        image: img('challenge-5', 1200, 800, 'Pharmacist working at a pharmacy counter', '40% 50%'),
        lead: 'Missing pharmacy integration:',
      },
      {
        body: 'Patients had to complete the entire intake form for repeat orders.',
        image: img('challenge-6', 1200, 800, 'Doctor ticking a digital checklist', '40% 50%'),
        lead: 'Reorders lacked auto-approval:',
      },
      {
        body: 'There was no HIPAA-compliant channel for provider-patient communication.',
        image: img('challenge-7', 1044, 1044, 'Doctor raising a hand over a document', '50% 45%'),
        lead: 'Broken communication:',
      },
      {
        body: 'Supporting multiple payment gateways and healthcare financing options required a more integrated payment system.',
        image: img(
          'challenge-8',
          1000,
          563,
          'Mobile e-payment login with payment icons',
          '55% 50%',
        ),
        lead: 'Scalable payment infrastructure:',
      },
    ],
  },
  hero: {
    blurb:
      'Automated clinical intake, intelligent provider matching, multistate pharmacy fulfillment, and a seamless patient portal.',
    blurbClassName: 'text-white',
    className: cn(
      'max-sm:bg-[color-mix(in_srgb,var(--color-info-1200)_55%,var(--color-neutral-1850))]',
      HERO_WASH_BLIV,
    ),
    chips: [
      { active: true, label: 'Healthtech' },
      { label: '7-figure monthly sales' },
      { label: '50+ care providers' },
    ],
    image: img(
      'hero',
      2400,
      1542,
      'Bliv compounded semaglutide and oral tirzepatide bottles wrapped in a blue Bliv ribbon',
      undefined,
      'inset(9.82% 11.8287% 10.6732% 0%)',
    ),
    imageClassName: HERO_PICTURE_BLIV,
    kind: 'banner',
    overlayClassName:
      'bg-linear-to-r from-info-1000-a82 via-info-900-a60 via-30% to-info-650-a00 to-62%',
    subtitle: 'GLP-1 & obesity care platform',
    subtitleClassName: 'text-info-250 sm:max-900:text-white',
    summary: {
      after: ', an end-to-end telehealth platform for GLP-1 weight management.',
      before: 'Built ',
      className: 'max-sm:bg-white/92 max-sm:bg-none',
      logo: img('logo', 388, 206, 'Bliv'),
      mark: 'Bliv',
      markClassName: 'text-primary',
    },
    title: 'Bliv',
    titleClassName: 'text-white',
    video: caseVideo('bliv', 'hero', 'Bliv platform case study video', 'bliv/hero-poster'),
  },
  integrations: {
    counts: [
      { label: 'integrations', value: '8' },
      { label: 'categories', value: '2' },
    ],
    groups: [
      {
        items: [
          {
            description: 'E-prescribing and prescriber NPI verification.',
            id: 'dosespot',
            title: 'DoseSpot',
          },
          {
            description: 'E-prescribing network connectivity.',
            id: 'surescripts',
            title: 'Surescripts',
          },
          { description: 'Pharmacy integration.', id: 'perfectrx', title: 'PerfectRx' },
          {
            description: 'Integration and management of multiple pharmacy partners.',
            id: 'multiple-pharmacy-networks',
            title: 'Multiple Pharmacy Networks',
          },
        ],
        title: 'E-prescribing & Pharmacy',
      },
      {
        items: [
          { description: 'Payment processing.', id: 'stripe', title: 'Stripe' },
          { description: 'Payment processing.', id: 'authorize-net', title: 'Authorize.net' },
          { description: 'Healthcare financing.', id: 'carecredit', title: 'CareCredit' },
          { description: 'Buy-now-pay-later payments.', id: 'klarna', title: 'Klarna' },
        ],
        title: 'Payment & Financing',
      },
    ],
    intro:
      'Realizing the need, we integrated partner pharmacies, multiple payment solutions, and communication platforms directly into the Bliv, enabling unified and seamless user experience.',
    pill: 'Section 05',
    title: 'Integrations',
  },
  markClassName: 'bg-brand-bliv text-white',
  overview: {
    headline:
      'Product design and engineering for Bliv, simplifying the way patients, providers and pharmacies connect for GLP-1 care.',
    label: 'overview',
    paragraphs: [
      'Bliv is a US-based telehealth platform specializing in GLP-1 weight management and obesity care.',
      'Staunch built an end-to-end digital healthcare platform connecting patients, licensed healthcare providers, and partner pharmacies through a unified system.',
      'The platform streamlines the entire patient journey, from medical intake and automated provider assignment to prescription management, pharmacy fulfillment, and medication reorders.',
    ],
    softFrom: 8,
  },
  related: RELATED_CASES,
  screens: {
    durationSeconds: 40,
    fit: 'cover',
    images: [
      img('screen-mobile-app', 850, 1026, 'Mobile app'),
      img('screen-patient-portal', 850, 1026, 'Patient portal'),
      img('screen-provider-portal', 769, 1026, 'Provider portal'),
    ],
    radiusClassName: 'rounded-lg',
  },
  slug: 'bliv',
  solution: BLIV_SOLUTION,
  stats: {
    image: img('overview', 1400, 951, 'Hero mockup (wide)'),
    imageHeight: 702,
    items: [
      { accent: '+', caption: 'Intake forms filled', value: '70K' },
      { accent: '+', caption: 'Patients served', value: '30K' },
      { accent: 'Hours', accentKind: 'word', caption: 'Provider review turnaround', value: '24' },
      { accent: '+', caption: 'Medication reorders per quarter', value: '2K' },
      { caption: 'States served', value: '50' },
    ],
    variant: 'list',
  },
  techStack: true,
};
