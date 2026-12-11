import { BOOK_CALL_URL } from '@/shared/site';

import type { FaqEntry, TeamSlot, Testimonial } from './closing-types';

const IMAGES = '/images/landing';

export const TESTIMONIALS_COPY = {
  label: 'Testimonials',
  titleAccent: 'say',
  titleLead: 'What our partners',
  titleTail: 'about us',
} as const;

export const TESTIMONIALS: readonly Testimonial[] = [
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
    name: 'Scott Jones',
    poster: `${IMAGES}/video-scott.webp`,
    role: 'Bliv, Founder',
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

const bliv = {
  alt: 'Staunch and Bliv team in front of the Bliv wall',
  src: `${IMAGES}/team-bliv.webp`,
};

export const TEAM_SLOTS: readonly TeamSlot[] = [
  { photos: [bliv], width: 936 },
  {
    photos: [
      {
        alt: 'Team with a clinic partner next to a skeleton model',
        src: `${IMAGES}/team-skeleton.webp`,
      },
    ],
    width: 585,
  },
  {
    photos: [
      {
        alt: 'Two partners at a Repair Price event',
        crop: { h: 0.953, w: 0.972, x: 0.0187, y: 0.0006 },
        src: `${IMAGES}/team-repair-price.webp`,
      },
    ],
    width: 446,
  },
  {
    photos: [
      {
        alt: 'Staunch booth at a healthcare expo',
        crop: { h: 1, w: 0.6333, x: 0.3663, y: -0.0012 },
        src: `${IMAGES}/team-booth.webp`,
      },
    ],
    width: 607,
  },
  {
    photos: [
      { alt: 'Team meeting a partner at Fareground', src: `${IMAGES}/team-fareground.webp` },
    ],
    width: 446,
  },
  {
    photos: [
      {
        alt: 'Three partners at an office',
        crop: { h: 0.9571, w: 0.9568, x: 0.0229, y: 0.024 },
        src: `${IMAGES}/team-trio.webp`,
      },
    ],
    width: 907.6,
  },
  {
    photos: [
      {
        alt: 'Team group photo with partners',
        height: 323,
        src: `${IMAGES}/team-group.webp`,
      },
      { ...bliv, crop: { h: 0.478, w: 0.9336, x: 0.0664, y: 0.3283 }, height: 284 },
    ],
    width: 416,
  },
  {
    photos: [
      {
        alt: 'Staunch team at a tech expo',
        crop: { h: 0.7524, w: 0.8015, x: 0, y: 0.1084 },
        src: `${IMAGES}/team-expo.webp`,
      },
    ],
    width: 907.6,
  },
  {
    photos: [
      {
        alt: 'Team workshop in a classroom',
        crop: { h: 1, w: 0.4694, x: 0.3692, y: -0.0006 },
        src: `${IMAGES}/team-classroom.webp`,
      },
    ],
    width: 446,
  },
];

export const FAQ_COPY = {
  description: 'Answers to common questions about setup, pricing, and how everything works.',
  titleAccent: 'Wondering',
  titleLead: 'Everything You’re',
} as const;

export const FAQ_ITEMS: readonly FaqEntry[] = [
  {
    answer:
      'Every project is scoped to its goals, so cost depends on the platform, integrations and timeline. After a short discovery call we send a fixed estimate with milestones before any work begins.',
    question: 'What does a project cost?',
    value: 'cost',
  },
  {
    answer:
      'The team works across the US and Pakistan, with a standing overlap of several hours each US workday so standups, reviews and releases happen live.',
    question: 'Where is the team, and what hours do you overlap?',
    value: 'team',
  },
  {
    answer:
      'You do, from day one. The repository is yours, and handover is documentation and a walkthrough rather than a negotiation.',
    question: 'Who owns the code and the IP?',
    value: 'ownership',
  },
  {
    answer:
      'Yes. We regularly join existing teams, follow your conventions and review process, and can take over a workstream or add capacity beside your engineers.',
    question: 'Can you work with our existing engineers?',
    value: 'engineers',
  },
  {
    answer:
      'No. Healthtech is where our compliance experience is deepest, but we also build proptech and edtech products and bring the same standards to each.',
    question: 'Do you only do healthtech?',
    value: 'industries',
  },
  {
    answer:
      'A first working MVP typically takes around 60 days. Timelines vary with scope, and we confirm a delivery plan after discovery.',
    question: 'How long does the build take?',
    value: 'timeline',
  },
  {
    answer:
      'Both. We can build end to end, or step in for architecture reviews, technical due diligence and guidance for your in-house team.',
    question: 'Do you build only, or do you offer consultation and guidance too?',
    value: 'consultation',
  },
];
