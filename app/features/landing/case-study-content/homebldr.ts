import { caseImage } from './images';
import { RELATED_CASES } from './related';
import type { CaseStudyContent } from './types';

const img = (name: string, w: number, h: number, alt: string, position = '50% 40%') =>
  caseImage(`homebldr/${name}`, w, h, alt, position);

export const HOMEBLDR: CaseStudyContent = {
  accentClassName: 'text-brand-homebldr',
  challenge: {
    intro:
      'Real estate financing was often slow, rigid, and difficult to access. Investors and their business partners faced several challenges:',
    kind: 'panels',
    panels: [
      {
        image: img('challenge-1', 1080, 1350, ''),
        text: 'Traditional financing processes could delay deals, making it harder for investors to act on promising opportunities.',
        title: 'Slow financing decisions',
      },
      {
        image: img('challenge-2', 236, 354, ''),
        text: 'Finding lenders and suitable loan products across different property types was often difficult.',
        title: 'Limited financing options',
      },
      {
        image: img('challenge-3', 236, 236, ''),
        text: 'Investors needed a better way to identify and evaluate properties that matched their investment criteria.',
        title: 'No tailored investment analysis',
      },
      {
        image: img('challenge-4', 970, 1200, ''),
        text: 'Agents and wholesalers had no simple way to offer financing directly to their clients or earn additional income from those transactions.',
        title: 'Limited partner opportunities',
      },
      {
        image: img('challenge-5', 1000, 667, ''),
        text: 'Investors completing multiple deals each year could face recurring origination fees.',
        title: 'Cost of repeat financing',
      },
    ],
  },
  hero: {
    blurb:
      'Helping real estate investors uncover renovation potential, evaluate rental returns, and compare opportunities with AI-powered property analysis.',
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
      '50% 50%',
    ),
    image: img(
      'hero',
      1318,
      825,
      'Homebldr property page on a tablet against an orange architectural backdrop',
      '50% 50%',
    ),
    kind: 'card',
    subtitle: 'From Property Data to Smarter Investments',
    title: 'Homebldr',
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
    className: 'pt-15 pb-28',
    durationSeconds: 48,
    fit: 'contain',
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
    image: img('overview', 946, 664, 'Smarter Capital hero scene in a living room', '100% 100%'),
    items: [
      { accent: 'Business Day', accentKind: 'word', caption: 'Loan terms delivered', value: '1' },
      { accent: '%', caption: 'Partner earnings per transaction', unit: 'More', value: '10' },
      { accent: '+', caption: 'Financing across asset classes', unit: 'Lenders', value: '200' },
      { caption: 'Origination fees waived with subscription', unit: 'Months', value: '12' },
    ],
    variant: 'tiles',
  },
  techStack: false,
};
