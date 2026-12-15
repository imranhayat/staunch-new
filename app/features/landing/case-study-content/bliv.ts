import { BOOK_CALL_URL } from '@/shared/site';

import { caseImage, caseVideo } from './images';
import { RELATED_CASES } from './related';
import type { CaseStudyContent } from './types';

const img = (
  name: string,
  w: number,
  h: number,
  alt: string,
  position?: string,
  viewBox?: string,
) => caseImage(`bliv/${name}`, w, h, alt, position, viewBox);

export const BLIV: CaseStudyContent = {
  accentClassName: 'text-site-cs-bliv',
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
    blurbClassName: 'text-site-bg-light',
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
      '0% 47.9184%',
      'inset(9.82% 11.8287% 10.6732% 0%)',
    ),
    kind: 'banner',
    overlayClassName:
      'bg-linear-to-r from-site-cs-bliv-wash-from via-site-cs-bliv-wash-mid via-30% to-site-cs-bliv-wash-to to-62%',
    subtitle: 'GLP-1 & obesity care platform',
    subtitleClassName: 'text-site-cs-bliv-subtitle',
    summary: {
      after: ', an end-to-end telehealth platform for GLP-1 weight management.',
      before: 'Built ',
      logo: img('logo', 388, 206, 'Bliv'),
      mark: 'Bliv',
      markClassName: 'text-site-cs-bliv-name',
    },
    title: 'Bliv',
    titleClassName: 'text-site-bg-light',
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
  markClassName: 'bg-site-cs-bliv text-site-bg-light',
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
    className: 'pb-[220px]',
    durationSeconds: 40,
    fit: 'cover',
    images: [
      img('screen-mobile-app', 850, 1026, 'Mobile app'),
      img('screen-patient-portal', 850, 1026, 'Patient portal'),
      img('screen-provider-portal', 769, 1026, 'Provider portal'),
    ],
    radiusClassName: 'rounded-[16px]',
  },
  slug: 'bliv',
  solution: {
    intro:
      'An end-to-end telehealth platform connecting patients, providers, and pharmacy networks.',
    mediaAspect: 1.6,
    mediaShare: 58,
    scrollPerStep: 500,
    steps: [
      {
        copy: {
          after: '.',
          before: 'Designed intuitive medical intake forms that allow patients to submit their ',
          mark: 'health information online',
        },
        id: 'onboarding',
        media: {
          image: img('solution-1', 1308, 684, 'Revamped patient intake form (mobile)', '100% 50%'),
          kind: 'image',
        },
        title: 'Streamlined Patient Onboarding',
      },
      {
        copy: {
          after: '.',
          before:
            'Implemented automated provider allocation based on location and availability, ensuring patient intakes are routed for clinical review ',
          mark: 'within 24 hours',
        },
        id: 'assignment',
        media: {
          image: img(
            'solution-2',
            2248,
            1522,
            'Visual flow: automatic care provider assignment',
            '50% 30%',
          ),
          kind: 'image',
        },
        title: 'Automated Provider Assignment',
      },
      {
        copy: {
          after: ' and request medication reorders.',
          before: 'Developed a patient portal that allows users to ',
          mark: 'manage their treatment journey',
        },
        id: 'portal',
        media: {
          image: img('solution-3', 1199, 672, 'Patient portal (screen 1)', '35% 50%'),
          kind: 'image',
        },
        title: 'Patient Self-Service Portal',
      },
      {
        copy: {
          after: ', write SOAP notes, and manage clinical decisions.',
          before: 'Built an EHR-style backend where healthcare professionals can ',
          mark: 'review patient assessments',
        },
        id: 'provider',
        media: {
          image: img('solution-4', 1482, 1062, 'Provider portal (EHR-style backend)', '50% 50%'),
          kind: 'image',
        },
        title: 'Dedicated Provider Portal',
      },
      {
        copy: {
          after:
            ' into orders, providers, and operations, giving full control over business decisions and workflows.',
          before: 'A centralized super admin panel offering ',
          mark: 'real-time visibility',
        },
        id: 'admin',
        media: {
          image: img('solution-5', 1448, 1086, 'Super admin panel dashboard', '50% 55%'),
          kind: 'image',
        },
        title: 'Super Admin Panel',
      },
      {
        copy: {
          after: ', reduce drop-offs, and boost conversions.',
          before: 'Integrated multiple payment gateways to ',
          mark: 'speed up checkout',
        },
        id: 'checkout',
        media: {
          kind: 'video',
          video: caseVideo(
            'bliv',
            'solution-6',
            'Modernized checkout flow on mobile',
            'bliv/solution-6-poster',
          ),
        },
        title: 'Modernized Checkout Flow',
      },
      {
        copy: {
          after: ' between patients and providers within the platform.',
          before: 'Introduced an integrated real-time chat channel for ',
          mark: 'direct communication',
        },
        id: 'chat',
        media: {
          image: img('solution-7', 1924, 2560, 'Patient-provider chat', '50% 46%'),
          kind: 'image',
        },
        title: 'Patient-Provider Chat',
      },
      {
        copy: {
          after: ' at home, in three simple steps.',
          before: 'From picking a plan to ',
          mark: 'receiving medication',
        },
        id: 'flow',
        media: {
          kind: 'flow',
          steps: [
            {
              ctaHref: BOOK_CALL_URL,
              ctaLabel: 'Get Started',
              image: img('flow-1', 1122, 1402, 'Step 1: Pick your plan'),
              text: 'Choose the treatment that fits your goals: GLP-1s for weight loss, ED meds, hair loss care, or peptide therapy (among many others). It all starts online, in your own time.',
              title: 'Pick your plan',
            },
            {
              ctaHref: BOOK_CALL_URL,
              ctaLabel: 'Get Started',
              image: img(
                'flow-2',
                1518,
                1694,
                'Step 2: Get approved',
                '100% 0%',
                'inset(0% 0% 11.3991% 1.1265%)',
              ),
              text: "Answer a few quick questions about your health. A licensed clinician reviews your info and, if it's right for you, writes the prescription (usually within a day).",
              title: 'Get approved',
            },
            {
              ctaHref: BOOK_CALL_URL,
              ctaLabel: 'Get Started',
              image: img(
                'flow-3',
                1582,
                1488,
                'Step 3: Receive your meds',
                '26.8216% 100%',
                'inset(12.458% 12.923% 0% 4.7366%)',
              ),
              text: 'Your medication is filled by a U.S. pharmacy and shipped straight to your door in discreet packaging, typically within 3–5 days.',
              title: 'Receive your meds',
            },
          ],
        },
        title: 'Patient Flow',
      },
    ],
  },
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
