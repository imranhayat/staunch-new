import { BOOK_CALL_URL } from '@/shared/site';

import type { TeamSlot, Testimonial } from './closing-types';

const IMAGES = '/images/landing';

export const TESTIMONIALS_COPY = {
  label: 'Testimonials',
  titleAccent: 'say',
  titleLead: 'What our partners',
  titleTail: 'about us',
} as const;

/** Every video card plays its Vimeo testimonial in the lightbox. */
const ALL_TESTIMONIALS: readonly Testimonial[] = [
  {
    kind: 'video',
    name: 'Scott Jones',
    poster: `${IMAGES}/video-scott.webp`,
    role: 'Bliv, Founder',
    vimeo: 'https://vimeo.com/1257829599',
  },
  {
    avatar: `${IMAGES}/avatar-william.webp`,
    kind: 'quote',
    name: 'William Schoefller',
    quote: [
      "We can't tell the difference between the Staunch engineers and our internal people.",
      "They're 100% a part of our team.",
    ],
    role: 'CEO, Instashowing',
    tone: 'teal',
  },
  {
    kind: 'video',
    name: 'Anthony Cipperoni',
    poster: `${IMAGES}/video-function-rx.webp`,
    role: 'Function Rx, Co-Founder',
    vimeo: 'https://vimeo.com/1257830485',
  },
  {
    kind: 'video',
    name: 'Scott Applebee',
    poster: `${IMAGES}/video-learner-pass.webp`,
    role: 'Learner Pass, Founder & CEO',
    vimeo: 'https://vimeo.com/1257830483',
  },
  {
    avatar: `${IMAGES}/avatar-orion.webp`,
    kind: 'quote',
    name: 'Orion Taraban',
    quote: [
      "I've worked with the Staunch team for several years. Their designers have created websites for two of my businesses, and I can count on them for quick turnarounds on any needed additions and emendations. Their work is always detailed and they've been extremely collaborative in their process.",
    ],
    role: 'CEO - StellarGRE',
    tone: 'lilac',
  },
  {
    kind: 'video',
    name: 'Matt Minkus',
    poster: `${IMAGES}/video-momentum.webp`,
    role: 'Momentum, Founder',
    vimeo: 'https://vimeo.com/1257830486',
  },
  {
    kind: 'video',
    name: 'Benjamin Cawood',
    poster: `${IMAGES}/video-wizardbid.webp`,
    role: 'Wizardbid, Founder',
    vimeo: 'https://vimeo.com/1257830484',
  },
  {
    avatar: `${IMAGES}/avatar-amrita.webp`,
    kind: 'quote',
    name: 'Amrita Ghosh',
    quote: [
      'Working with Staunch Studio has been an amazing experience. Beyond their technical knowledge and skills, they genuinely care about the product, demonstrate true ownership, and act as partners bringing the vision to life.',
    ],
    role: 'Founder - Juggle Ease',
    tone: 'cream',
  },
  {
    avatar: `${IMAGES}/avatar-adam.webp`,
    kind: 'quote',
    name: 'Adam Eldibany',
    quote: [
      'I had an exceptional experience working with Staunch for the development and design of my Web App. Their expertise and dedication brought my vision to life seamlessly!',
    ],
    role: 'CEO, HomeBldr',
    tone: 'lilac',
  },
  {
    avatar: `${IMAGES}/avatar-george.webp`,
    kind: 'quote',
    name: 'George Rabanal',
    quote: [
      'Staunch has been able to produce a solid and stable web platform. Their commitment and understanding to the project’s scope has been outstanding. Highly Recommended!',
    ],
    role: 'Founder & CEO, PathSync',
    tone: 'teal',
  },
  {
    avatar: `${IMAGES}/avatar-diana.webp`,
    kind: 'quote',
    name: 'Diana Prada',
    quote: [
      'The Staunch team has been very professional and responsive. They provided regular updates throughout the project. I highly recommend their team to others!',
    ],
    role: 'CEO, Animetics',
    tone: 'cream',
  },
  {
    avatar: `${IMAGES}/avatar-daniel.webp`,
    kind: 'quote',
    name: 'Daniel Utzeri',
    quote: [
      'I had a fantastic experience with Staunch. The team was professional, efficient, and attentive throughout the entire process. Highly recommended!',
    ],
    role: 'Founder & CEO, Get Pricing Power',
    tone: 'lilac',
  },
  {
    avatar: `${IMAGES}/avatar-david.webp`,
    kind: 'quote',
    name: 'David Rose',
    quote: [
      'Staunch builds up a high-level of trust, and continues to earn it. Their ability to timely communicate and getting things done is outstanding.',
    ],
    role: 'CEO, Cruisers Link',
    tone: 'teal',
  },
  {
    avatar: `${IMAGES}/avatar-christian.webp`,
    kind: 'quote',
    name: 'Christian Adams',
    quote: [
      'From scope, architecture, and design perspectives, Staunch is the best team I have worked with so far.',
    ],
    role: 'CEO, Repair Pricer',
    tone: 'cream',
  },
  {
    avatar: `${IMAGES}/avatar-jeffery.webp`,
    kind: 'quote',
    name: 'Jeffery Adai',
    quote: [
      'Staunch is the complete package. I cannot imagine anyone doing a better job than they have done for us.',
    ],
    role: 'CEO, Player Portals',
    tone: 'lilac',
  },
  {
    avatar: `${IMAGES}/avatar-faisal.webp`,
    kind: 'quote',
    name: 'Faisal Khan',
    quote: [
      'Knowledge of the process and commitment to producing quality products makes Staunch a great team.',
    ],
    role: 'CEO, Scholar Den',
    tone: 'teal',
  },
  {
    avatar: `${IMAGES}/avatar-jon.webp`,
    kind: 'quote',
    name: 'Jon Holstead',
    quote: [
      'I wanted to find a way to use AI to make a passive income stream by just writing hundreds of tweets and converting them into blogs. The optimal strategy of this AI system has not only saved my man-hours by execution cost too.',
    ],
    role: 'Content Creator, Fiverr',
    tone: 'cream',
  },
];

/** Video testimonials lead, then the written ones; each group keeps the order above. */
export const TESTIMONIALS: readonly Testimonial[] = [
  ...ALL_TESTIMONIALS.filter((item) => item.kind === 'video'),
  ...ALL_TESTIMONIALS.filter((item) => item.kind === 'quote'),
];

export const CTA_COPY = {
  action: { href: BOOK_CALL_URL, label: 'Book a call' },
  avatars: [
    { alt: 'Staunch client', src: `${IMAGES}/avatar-man.webp` },
    { alt: 'Staunch client', src: `${IMAGES}/avatar-young.webp` },
    { alt: 'Staunch client', src: `${IMAGES}/video-scott.webp` },
  ],
  description: "Tell us what you're shipping and we'll tell you how we'd do it",
  title: 'Want us on your build?',
} as const;

export const TEAM_COPY = {
  lines: [
    [{ text: 'Real ' }, { accent: true, text: 'team' }, { text: ', real' }],
    [{ accent: true, text: 'offices' }, { text: ', real deal.' }],
  ],
} as const;

export const TEAM_SLOTS: readonly TeamSlot[] = [
  {
    photos: [
      {
        alt: 'Staunch and Bliv team in front of the Bliv wall',
        src: `${IMAGES}/team-bliv-wall.webp`,
      },
    ],
    width: 936,
  },
  {
    photos: [
      {
        alt: 'Team with a clinic partner next to a skeleton model',
        src: `${IMAGES}/team-clinic-skeleton.webp`,
      },
    ],
    width: 585,
  },
  {
    photos: [
      {
        alt: 'Staunch founder speaking on stage at a Payoneer event',
        src: `${IMAGES}/team-payoneer-stage.webp`,
      },
    ],
    width: 936,
  },
  {
    photos: [
      {
        alt: 'Two partners at a Repair Pricer event',
        src: `${IMAGES}/team-repair-pricer-event.webp`,
      },
    ],
    width: 446,
  },
  {
    photos: [
      {
        alt: 'Staunch team speaking in a lecture hall',
        height: 323,
        src: `${IMAGES}/team-lecture-hall.webp`,
      },
      {
        alt: 'Staunch booth at a career fair',
        height: 284,
        src: `${IMAGES}/team-career-fair-booth.webp`,
      },
    ],
    width: 416,
  },
  {
    photos: [
      { alt: 'Team talking with partners at an event', src: `${IMAGES}/team-partner-event.webp` },
    ],
    width: 607,
  },
  {
    photos: [{ alt: 'Three partners at an office', src: `${IMAGES}/team-partner-trio.webp` }],
    width: 907.6,
  },
  {
    photos: [{ alt: 'Team meeting in a conference room', src: `${IMAGES}/team-meeting-room.webp` }],
    width: 607,
  },
];
