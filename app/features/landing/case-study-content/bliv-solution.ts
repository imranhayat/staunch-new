import { BOOK_CALL_URL } from '@/shared/site';

import { blivImage as img } from './bliv-image';
import { caseVideo } from './images';
import type { CaseStudyContent } from './types';

export const BLIV_SOLUTION: CaseStudyContent['solution'] = {
  intro: 'An end-to-end telehealth platform connecting patients, providers, and pharmacy networks.',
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
        image: img(
          'solution-3-portal',
          2400,
          1500,
          'Patient portal screens: review information, select dose, select medication',
          '50% 50%',
        ),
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
};
