import { cn } from '@/shared/lib/utils';

import { HERO_PICTURE_HOMEBLDR, HERO_WASH_HOMEBLDR } from './hero-picture';
import { caseImage } from './images';
import { RELATED_CASES } from './related';
import type { CaseStudyContent } from './types';

const img = (name: string, w: number, h: number, alt: string, position = '50% 40%') =>
  caseImage(`homebldr/${name}`, w, h, alt, position);

export const HOMEBLDR: CaseStudyContent = {
  accentClassName: 'text-brand-homebldr',
  challenge: {
    frame: 'portrait',
    headingClassName: 'mb-20',
    intro:
      'Real estate financing was often slow, rigid, and difficult to access. Investors and their business partners faced several challenges:',
    kind: 'rows',
    leadColor: 'var(--color-brand-homebldr)',
    rows: [
      {
        body: 'Traditional financing processes could delay deals, making it harder for investors to act on promising opportunities.',
        image: img(
          'challenge-1',
          1080,
          1350,
          'Investor stressed over bills and credit cards at a kitchen table',
        ),
        lead: 'Slow financing decisions:',
      },
      {
        body: 'Finding lenders and suitable loan products across different property types was often difficult.',
        image: img(
          'challenge-2',
          236,
          354,
          'Hands working with a calculator and paperwork',
          '50% 50%',
        ),
        lead: 'Limited financing options:',
      },
      {
        body: 'Investors needed a better way to identify and evaluate properties that matched their investment criteria.',
        image: img(
          'challenge-3',
          1080,
          1620,
          'Hands holding a model building over investment reports',
          '50% 30%',
        ),
        className: 'min-h-27',
        lead: 'No tailored investment analysis:',
      },
      {
        body: 'Agents and wholesalers had no simple way to offer financing directly to their clients or earn additional income from those transactions.',
        image: img(
          'challenge-4',
          970,
          1200,
          'Two business partners discussing at a coffee table',
          '50% 50%',
        ),
        lead: 'Limited partner opportunities:',
      },
      {
        body: 'Investors completing multiple deals each year could face recurring origination fees.',
        image: img(
          'challenge-5',
          1080,
          1770,
          'Model house with coins and a calculator on dollar bills',
          '50% 50%',
        ),
        lead: 'Cost of repeat financing:',
      },
    ],
  },
  hero: {
    blurb:
      'Helping real estate investors uncover renovation potential, evaluate rental returns, and compare opportunities with AI-powered property analysis.',
    blurbClassName: 'text-neutral-1950',
    className: cn('max-sm:bg-primary-soft', HERO_WASH_HOMEBLDR),
    chips: [
      { active: true, label: 'Proptech' },
      { label: '30,000+ active users' },
      { label: '100+ countries' },
    ],
    feature: img(
      'feature',
      2200,
      1476,
      'Homebldr property page on a laptop surrounded by grass and flowers',
      '50% 55%',
    ),
    image: img(
      'hero',
      1318,
      825,
      'Homebldr property page on a tablet against an orange architectural backdrop',
    ),
    imageClassName: HERO_PICTURE_HOMEBLDR,
    kind: 'banner',
    overlayClassName:
      'bg-linear-to-b from-transparent via-white/80 via-20% to-white/60 dark:via-neutral-2200/80 dark:to-neutral-2200/60 900:hidden',
    subtitle: 'From Property Data to Smarter Investments',
    subtitleClassName: 'text-neutral-1500',
    summary: {
      after: ', an AI-powered financing platform for investors.',
      before: 'Built ',
      className: '900:-translate-x-3 w-[min(--spacing(252),calc(100%---spacing(7)))]',
      logo: {
        alt: 'Homebldr',
        height: 36,
        src: '/images/case-studies/homebldr/logo.svg',
        width: 36,
      },
      logoClassName: 'h-9 900:h-9',
      mark: 'Homebldr',
      markClassName: 'text-brand-homebldr',
    },
    title: 'Homebldr',
    titleClassName: 'font-medium text-neutral-2200',
  },
  markClassName: 'bg-brand-homebldr text-white',
  overview: {
    headline:
      'HomeBldr is a financing platform built for real estate investors, agents, and wholesalers.',
    label: 'Overview',
    paragraphs: [
      'It connects investors with capital partners and lenders across property types, from fix-and-flips and rentals to commercial real estate and land.',
      'Staunch built the platform with AI-powered buy-box analysis, flexible financing subscriptions, and branded partner portals that help agents and wholesalers offer financing to their own clients.',
    ],
    softFrom: 9,
  },
  related: RELATED_CASES,
  screens: {
    itemWidth: 425,
    durationSeconds: 40,
    fit: 'cover',
    images: [
      img('screen-ltc', 840, 1026, "Why 100% LTC doesn't mean 0% cash needed"),
      img('screen-economics', 825, 1026, 'Unlock better financing economics'),
      img('screen-testimonial', 826, 1026, 'Homebldr investor testimonial'),
      img('screen-cost-per-deal', 906, 1026, 'Lower your cost per deal as you scale'),
    ],
    radiusClassName: 'rounded-lg',
  },
  slug: 'homebldr',
  solution: {
    intro:
      'We built a centralized financing platform connecting investors to dozens of lenders across different asset classes.',
    mediaShare: 54,
    scrollPerStep: 500,
    stageClassName: '900:h-[clamp(--spacing(130),calc(100vh---spacing(35)),--spacing(190))]',
    headingClassName: 'mt-40',
    paragraphClassName: 'max-w-110 font-display text-heading-sm',
    titleClassName: 'font-display',
    steps: [
      {
        copy: {
          after: ' based on their investment criteria.',
          before: 'Helps investors identify and evaluate ',
          mark: 'high-potential properties',
        },
        id: 'buy-box',
        media: {
          image: img('feature', 2200, 1476, 'Property search interface on a laptop'),
          kind: 'image',
        },
        title: 'AI-powered buy-box analysis',
      },
      {
        copy: {
          after: ', multifamily, commercial properties, and land.',
          before: 'Connects investors with dozens of capital partners offering loans for ',
          mark: 'fix-and-flips, rentals, new construction',
        },
        id: 'lenders',
        media: {
          image: img('screen-ltc', 840, 1026, "Why 100% LTC doesn't mean 0% cash needed"),
          kind: 'image',
        },
        title: 'Access to a lender network',
      },
      {
        copy: {
          after: ', making repeat transactions more cost-effective.',
          before: 'Allows investors to waive loan origination fees ',
          mark: 'for 12 months',
        },
        id: 'subscription',
        media: {
          image: img(
            'screen-economics',
            825,
            1026,
            'Unlock better financing economics',
            '50% 100%',
          ),
          kind: 'image',
        },
        title: 'Investor Subscription',
      },
      {
        copy: {
          after: '.',
          before:
            'Gives agents and wholesalers an embeddable financing experience they can offer to their own clients while earning ',
          mark: 'additional commission',
        },
        id: 'portals',
        media: {
          image: img('screen-testimonial', 826, 1026, 'Homebldr investor testimonial', '50% 70%'),
          kind: 'image',
        },
        title: 'Branded partner financing portals',
      },
      {
        copy: {
          after: '.',
          before: 'Helps investors receive financing terms within ',
          mark: 'one business day',
        },
        id: 'terms',
        media: {
          image: img('solution-5', 1264, 1580, 'Loan eligibility mobile screen'),
          kind: 'image',
        },
        title: 'Faster loan terms',
      },
    ],
  },
  stats: {
    image: img('overview', 946, 664, 'Smarter Capital hero scene in a living room', '50% 50%'),
    items: [
      { accent: 'Day', caption: 'Business day loan terms delivered', value: '1' },
      { accent: '%', caption: 'More partner earnings per transaction', value: '10' },
      { accent: '+', caption: 'Lenders financing across asset classes', value: '200' },
      { caption: 'Months of origination fees waived with subscription', value: '12' },
    ],
    variant: 'list',
  },
  techStack: false,
};
