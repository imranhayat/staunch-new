import { cn } from '@/shared/lib/utils';

import { HERO_PICTURE_INSTASHOWING, HERO_WASH_INSTASHOWING } from './hero-picture';
import { caseImage, caseVideo } from './images';
import { RELATED_CASES } from './related';
import type { CaseStudyContent } from './types';

const img = (name: string, w: number, h: number, alt: string, position?: string) =>
  caseImage(`instashowing/${name}`, w, h, alt, position);

export const INSTASHOWING: CaseStudyContent = {
  accentClassName: 'text-primary-600',
  challenge: {
    frame: 'portrait',
    intro: 'Property showing coordination was taking too much manual effort.',
    kind: 'rows',
    rows: [
      {
        body: 'Agents had to coordinate every showing manually, leading to double bookings, missed appointments, and last-minute changes.',
        image: img('challenge-1', 944, 944, 'Woman scheduling showings on her phone', '60% 50%'),
        lead: 'Scheduling By Phone & Text:',
      },
      {
        body: 'Listing details had to be shared manually, creating a risk of outdated information and bookings for properties no longer available.',
        image: img('challenge-2', 736, 1104, 'Modern office desk with laptop and a team talking'),
        lead: 'No MLS Integration:',
      },
      {
        body: 'Buyer agents had no simple online or mobile way to request and book available showing slots.',
        image: img(
          'challenge-3',
          720,
          1280,
          'Agent and clients reviewing a loan application with a model house',
          '50% 60%',
        ),
        lead: 'No Self-Service Booking:',
        className: 'min-h-27',
      },
      {
        body: 'There was no structured way to collect feedback or follow up after showings.',
        image: img('challenge-4', 735, 956, 'Hand signing a document'),
        lead: 'Limited follow-up:',
      },
      {
        body: "The brokerage couldn't easily track showing activity, agent performance, or how showings translated into offers.",
        image: img(
          'challenge-5',
          1024,
          1024,
          'Reviewing a property value chart with a magnifying glass',
          '55% 50%',
        ),
        lead: 'Little operational visibility:',
      },
    ],
  },
  hero: {
    blurb:
      'We built a centralized platform for booking property showings, coordinating appointments, and managing offers, all in one place.',
    blurbClassName: 'text-neutral-2200',
    chips: [{ active: true, label: 'PROPTECH' }, { label: 'Real-Time Market Visibility' }],
    className: cn('max-sm:bg-primary-soft', HERO_WASH_INSTASHOWING),
    image: img('hero', 2400, 1390, 'Illustrated modern house with a for-sale sign'),
    imageClassName: cn(
      'sm:object-bottom sm:max-900:mask-[linear-gradient(90deg,transparent_25%,black_55%)]!',
      HERO_PICTURE_INSTASHOWING,
    ),
    kind: 'banner',
    subtitle: 'From Showing Chaos to Seamless Scheduling',
    subtitleClassName: 'text-info-1200',
    summary: {
      after: ', making real estate showings effortless.',
      before: 'Redesigning ',
      className: 'w-[min(--spacing(246),calc(100%---spacing(7)))]',
      logo: img('logo', 338, 88, 'instashowing'),
      logoClassName: 'h-control-md 900:h-control-md',
      mark: 'instashowing',
      markClassName: 'text-brand-instashowing',
    },
    title: 'Instashowing',
    titleClassName: 'font-medium text-primary-500',
    video: caseVideo(
      'instashowing',
      'hero',
      'Product website shown on a laptop',
      'instashowing/hero-poster',
    ),
  },
  markClassName: 'bg-brand-instashowing text-white',
  overview: {
    headline:
      'Ongoing product design for Instashowing, simplifying the way real estate professionals manage property showings.',
    label: 'overview',
    paragraphs: [
      'InstaShowing is a US-based real estate brokerage with around 20 agents managing property showings and buyer appointments. Staunch built a custom platform to bring scheduling, property listings, and agent coordination into one place.',
      'The platform was also designed with future expansion in mind, ensuring multi-tenant architecture, giving the brokerage a foundation to offer the solution to other real estate businesses.',
    ],
    softFrom: 8,
  },
  related: RELATED_CASES,
  screens: {
    durationSeconds: 40,
    fit: 'cover',
    images: [
      img('screen-mobile-app', 850, 1026, 'Instashowing mobile app'),
      img('screen-dashboard', 850, 1026, 'Instashowing dashboard'),
      img('screen-profile-card', 769, 1026, 'Instashowing profile card'),
    ],
    radiusClassName: 'rounded-lg',
  },
  slug: 'instashowing',
  solution: {
    intro:
      "A centralized platform for scheduling, property data, and brokerage operations. Staunch built a custom platform with capabilities designed around the brokerage's day-to-day needs.",
    mediaAspect: 1.6,
    mediaShare: 58,
    scrollPerStep: 575,
    steps: [
      {
        copy: {
          after: ' without endless back-and-forth.',
          before: 'Lets buyer agents request and ',
          mark: 'book property showings',
        },
        id: 'scheduler',
        media: {
          images: [
            img('solution-1a', 1264, 1340, 'Modern Rentals. Better Management. A-frame sign'),
            img('solution-1b', 1264, 1340, 'Property card and rent collected on laptop'),
          ],
          kind: 'pair',
        },
        title: 'Self-Service Showing Scheduler',
      },
      {
        copy: {
          after: ' with the source.',
          before: 'Connects property listings to the scheduling process, keeping listing ',
          mark: 'information aligned',
        },
        id: 'mls',
        media: {
          image: img('solution-2', 1600, 1061, 'Simpler property management billboard'),
          kind: 'image',
        },
        title: 'MLS Integration',
      },
      {
        copy: {
          after: ' and showing activity.',
          before: 'Gives the brokerage a centralized way to ',
          mark: 'manage agents',
        },
        id: 'agents',
        media: {
          images: [
            img('solution-3a', 1264, 1540, 'House key hand-off'),
            img('solution-3b', 1264, 1540, 'Agents shaking hands over floor plans'),
          ],
          kind: 'pair',
        },
        title: 'Agent and brokerage management:',
      },
      {
        copy: {
          after: ', with subscription billing as part of the expansion model.',
          before: 'The platform was structured to support future use by ',
          mark: 'multiple brokerages',
        },
        id: 'saas',
        media: {
          image: img(
            'solution-4',
            1200,
            675,
            'Architect reviewing plans in front of a modern home',
          ),
          kind: 'image',
        },
        title: 'A foundation for SaaS expansion:',
      },
    ],
  },
  stats: {
    image: img('overview', 1600, 1123, "Instashowing 'A better place to live' poster mockup"),
    items: [
      { accent: '+', caption: 'Listings Created', value: '75K' },
      { accent: '+', caption: 'Agents', value: '40K' },
      { accent: '+', caption: 'Showings Booked', value: '500K' },
      { caption: 'Conversion rate improvement', value: '75%' },
    ],
    variant: 'list',
  },
  techStack: false,
};
