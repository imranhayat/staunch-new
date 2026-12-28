import { cn } from '@/shared/lib/utils';

import { HERO_PICTURE_KARPA_TABLET, HERO_WASH_KARPA_TABLET } from './hero-picture';
import { caseImage, caseVideo } from './images';
import { RELATED_CASES } from './related';
import type { CaseStudyContent } from './types';

const img = (name: string, w: number, h: number, alt: string, position?: string) =>
  caseImage(`karpa/${name}`, w, h, alt, position);

const BLURB =
  'Karpa Health helps healthcare businesses offering GLP-1, HRT/TRT, peptide therapy, skincare, and other wellness treatments launch branded telehealth services without the technical overhead of building their own infrastructure.';

/** On phones the hero background blends from a light wash into the blue of the picture, in light and dark mode. */
const PHONE_HERO_WASH =
  'max-sm:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-info-400)_12%,var(--color-white)),color-mix(in_srgb,var(--color-info-400)_50%,var(--color-white))_--spacing(110))]';

/** Static page copy and asset paths, no logic; kept in one file so the page reads top to bottom (over 300 lines for that reason). */
export const KARPA: CaseStudyContent = {
  accentClassName: 'text-brand-karpa',
  challenge: {
    frame: 'portrait',
    intro:
      'Clinics looking to launch telehealth services faced friction across platform ownership, patient access, medication fulfillment, and ongoing care management.',
    kind: 'rows',
    rows: [
      {
        body: 'Clinics relied on separate systems and vendors for patient intake, provider access, pharmacy coordination, and billing.',
        image: img(
          'challenge-1',
          1084,
          1622,
          'Clinician working through paper records and printed reports',
        ),
        lead: 'Fragmented operations:',
      },
      {
        body: 'Patients waited weeks to get matched with an appropriate provider, delaying access to treatment.',
        image: img(
          'challenge-2',
          1084,
          1622,
          'Appointment list showing a waitlisted visit and the next slot in 14 days',
        ),
        lead: 'Delayed provider access:',
      },
      {
        body: 'Third-party platforms often controlled platform ownership and merchant-of-record status, limiting clinic autonomy.',
        image: img('challenge-3', 1084, 1622, 'Hands signing a vendor agreement'),
        lead: 'Vendor dependency:',
      },
      {
        body: 'Patients sourced prescriptions separately, with no integrated workflow for medication delivery.',
        image: img(
          'challenge-4',
          1084,
          1622,
          'Phone showing a prescriptions and medication delivery screen',
        ),
        lead: 'Missing medication fulfillment:',
      },
      {
        body: 'Clinics lacked automated reminders and follow-ups to help patients stay on their treatment plans.',
        image: img(
          'challenge-5',
          1084,
          1622,
          'Phone showing a treatment plan with a refill reminder and a treatment gap',
        ),
        lead: 'Manual refill management:',
      },
      {
        body: 'Managing HIPAA requirements, state licensing, and pharmacy partnerships added operational overhead to launching telehealth services.',
        image: img(
          'challenge-6',
          1084,
          1622,
          'Compliance overhead: HIPAA requirements, state licensing and pharmacy partnerships',
        ),
        lead: 'Compliance complexity:',
      },
    ],
  },
  hero: {
    blurb: BLURB,
    blurbClassName: 'text-neutral-2200 max-sm:text-body-base',
    chips: [{ active: true, label: '50 states covered' }, { label: '100% licensed providers' }],
    className: cn(PHONE_HERO_WASH, HERO_WASH_KARPA_TABLET),
    image: img(
      'hero',
      2636,
      1650,
      'Karpa Health telehealth platform over a map of the United States',
    ),
    imageClassName: HERO_PICTURE_KARPA_TABLET,
    kind: 'banner',
    subtitle: 'White-label telehealth platform',
    subtitleClassName: 'text-neutral-850 max-sm:text-body-lg',
    textClassName: 'max-sm:mx-(--page-gutter)',
    title: 'Karpa Health',
    titleClassName: 'text-black',
    video: caseVideo(
      'karpa',
      'hero',
      'Karpa white-label dashboard and patient portal',
      'karpa/hero-poster',
    ),
  },
  integrations: {
    accent: 'blue',
    counts: [],
    groups: [
      {
        items: [
          {
            description: "Medical information collected on the clinic's own domain.",
            id: 'branded-intake',
            title: 'Branded intake',
          },
          {
            description: 'Patient identity confirmed before provider review.',
            id: 'identity-verified',
            title: 'Identity verified',
          },
          {
            description: 'Independent licensed provider, by treatment program and state.',
            id: 'provider-matched',
            title: 'Provider matched',
          },
          {
            description: 'Reviewed and approved by the licensed provider.',
            id: 'prescription-approved',
            title: 'Prescription approved',
          },
        ],
        title: 'Intake to prescription',
      },
      {
        items: [
          {
            description: 'Routed to licensed pharmacy partners for preparation.',
            id: 'pharmacy-fulfillment',
            title: 'Pharmacy fulfillment',
          },
          {
            description: 'Medication delivered directly to the patient.',
            id: 'doorstep-delivery',
            title: 'Doorstep delivery',
          },
          {
            description: 'Automated follow-ups keep patients on their treatment plans.',
            id: 'follow-up-messages',
            title: 'Follow-up messages',
          },
          {
            description: 'Sent automatically; each refill returns to pharmacy fulfillment.',
            id: 'refill-reminder',
            title: 'Refill reminder',
          },
        ],
        title: 'Fulfillment to refill',
      },
    ],
    intro:
      "From branded intake to automated refills, every step of the patient journey runs on the clinic's own platform.",
    pill: 'Patient journey',
    title: 'How Care Flows',
  },
  markClassName: 'bg-brand-karpa text-white',
  overview: {
    headline:
      'Product design and engineering for Karpa Health, helping clinics launch branded telehealth services without the technical overhead.',
    label: 'overview',
    paragraphs: [
      BLURB,
      'Staunch developed a white-label platform that gives clinics ownership of their telehealth operations, including their brand, patient relationships, and payment processing.',
      'Its workflows were designed to make ongoing care more accessible, enabling faster provider matching, doorstep medication delivery, and automated reminders for recurring prescriptions.',
    ],
    softFrom: 7,
  },
  related: RELATED_CASES,
  screens: {
    durationSeconds: 40,
    fit: 'cover',
    pausable: false,
    images: [
      img(
        'screen-1',
        1152,
        864,
        'Karpa clinic dashboard on a laptop with the patient portal on a phone',
      ),
      img('screen-2', 1152, 864, 'Karpa white-label telehealth website on a desktop and tablet'),
      img('screen-3', 1152, 864, 'Karpa branded clinic reception with a dashboard display'),
      img('screen-5', 1152, 864, 'Karpa at-home diagnostic lab kit and prepaid return mailer'),
      img('screen-6', 1152, 864, 'Karpa dashboard on a tablet with branded stationery'),
    ],
    radiusClassName: 'rounded-lg',
  },
  slug: 'karpa',
  solution: {
    className: 'pb-0',
    intro:
      'We built a white-label platform that allows clinics offering GLP-1, HRT/TRT, peptide therapy, and other wellness treatments to launch and operate their own branded healthcare services without handling the technical setup.',
    mediaAspect: 1.6,
    mediaShare: 58,
    scrollPerStep: 575,
    steps: [
      {
        copy: {
          after: ', with ownership of patient relationships and platform operations.',
          before: 'Gives clinics a fully branded website, intake experience, and patient portal ',
          mark: 'under their own domain',
        },
        id: 'white-label',
        media: {
          kind: 'video',
          video: caseVideo(
            'karpa',
            'solution-1',
            'White-label clinic dashboard',
            'karpa/solution-1-poster',
          ),
        },
        title: 'White-Label Platform Ownership',
      },
      {
        copy: {
          after: ' and set their own prices.',
          before:
            "Connects patient checkout to the clinic's own payment processor, allowing clinics to ",
          mark: 'collect payments directly',
        },
        id: 'merchant-of-record',
        media: {
          image: img('solution-2', 1432, 896, 'Merchant-of-record payout cards'),
          kind: 'image',
        },
        title: 'Merchant-of-Record Control',
      },
      {
        copy: {
          after: '.',
          before:
            'Connects patients with independent licensed providers based on their treatment program and state, reducing matching times ',
          mark: 'from weeks to hours',
        },
        id: 'provider-matching',
        media: {
          image: img('solution-3', 1432, 896, 'Provider matching timeline'),
          kind: 'image',
        },
        title: 'Provider Matching',
      },
      {
        copy: {
          after: ' through branded digital intake workflows before provider review.',
          before: 'Collects medical information and ',
          mark: 'verifies patient identity',
        },
        id: 'intake',
        media: {
          kind: 'video',
          video: caseVideo(
            'karpa',
            'solution-4',
            'Branded patient intake flow',
            'karpa/solution-4-poster',
          ),
        },
        title: 'Automated Patient Intake',
      },
      {
        copy: {
          after: '.',
          before:
            'Routes approved prescriptions to licensed pharmacy partners for medication preparation and ',
          mark: 'direct-to-patient delivery',
        },
        id: 'pharmacy',
        media: {
          kind: 'video',
          video: caseVideo(
            'karpa',
            'solution-5',
            'Pharmacy fulfillment tracking',
            'karpa/solution-5-poster',
          ),
        },
        title: 'Integrated Pharmacy Fulfillment',
      },
      {
        copy: {
          after:
            ' and follow-up messages to help patients stay on their treatment plans without manual clinic intervention.',
          before: 'Sends ',
          mark: 'refill reminders',
        },
        id: 'refills',
        media: {
          kind: 'video',
          video: caseVideo(
            'karpa',
            'solution-6',
            'Automated refill reminder',
            'karpa/solution-6-poster',
          ),
        },
        title: 'Automated Refill Management',
      },
      {
        copy: {
          after:
            ', and patient communication within the platform, eliminating the need for separate tools.',
          before: 'Combines appointment scheduling, ',
          mark: 'video consultations',
        },
        id: 'telehealth',
        media: {
          image: img('solution-7', 1432, 896, 'Patient and provider messaging'),
          kind: 'image',
        },
        title: 'Built-In Telehealth',
      },
    ],
  },
  stats: {
    fullFrame: true,
    image: {
      ...img(
        'coverage-map',
        1467,
        1072,
        'Map of the United States with licensed provider cards and a new patient matched in 4 minutes',
      ),
      smallSrc: undefined,
      src: '/images/case-studies/karpa/coverage-map.svg',
    },
    items: [
      { caption: 'States covered', value: '50' },
      { accent: '%', caption: 'Licensed providers', value: '100' },
      { accent: '%', caption: 'Month-over-month intake growth', value: '37' },
      { accent: 'Days', accentKind: 'word', caption: 'Intake to shipped', value: '3' },
      { accent: '%', caption: 'Month-over-month revenue growth', value: '34' },
    ],
    variant: 'list',
  },
  techStack: false,
};
