import { BOOK_CALL_URL } from '@/shared/site';

import { EDTECH_CASES } from './industry-content';
import type { CaseStudy, ServePanel } from './industry-types';

const IMAGES = '/images/edtech';

export const EDTECH_HERO_COPY = {
  dashboard: { height: 993, src: `${IMAGES}/hero-dashboard.webp`, width: 1400 },
  description:
    'Digital classrooms, assessment engines, personalized learning platforms, we engineer the products powering modern education.',
  glow: { height: 433, src: `${IMAGES}/hero-glow.webp`, width: 373 },
  primaryCta: { href: BOOK_CALL_URL, label: 'Book a Discovery call' },
  secondaryCta: { href: '#edtech-case-studies', label: 'View our work' },
  title: 'Building the next generation of learning platforms',
} as const;

/** The Edtech page shows the StellarGRE button as glass; the shared card keeps the white one. */
const PAGE_CASE_OVERRIDES: Record<string, Partial<CaseStudy>> = {
  stellargre: { ctaVariant: 'glass' },
};

export const EDTECH_PAGE_CASES: readonly CaseStudy[] = EDTECH_CASES.map((study) => ({
  ...study,
  ...PAGE_CASE_OVERRIDES[study.id],
}));

export const EDTECH_CASES_COPY = { title: 'Our Work' } as const;

export const EDTECH_SOLUTIONS_COPY = {
  description:
    'Every education business has a different approach to teaching, learning, and supporting students. We build the technology to fit yours.',
  title: 'EdTech Solutions We Build',
} as const;

export interface EdtechSolution {
  art: { height: number; src: string; width: number };
  /** `light` cards hold dark text; the Test Preparation card holds white text. */
  tone: 'dark' | 'light';
  /** Revealed beside the title; the AI card has none. */
  description?: string;
  id: string;
  /** Colour of the card behind the picture when the card is stacked (below 1280px). */
  stackedClassName: string;
  /** Where the text sits over the picture at 1280px and up. */
  textClassName: string;
  title: string;
  /** Title size: `md` is 24px, `lg` is 36px. */
  titleSize: 'lg' | 'md';
  /** Which part of the picture stays visible when it is cropped (stacked layout). */
  stackedArtClassName: string;
}

const art = (name: string, width: number, height: number) => ({
  height,
  src: `${IMAGES}/solutions/${name}.webp`,
  width,
});

export const EDTECH_SOLUTIONS = {
  ai: {
    art: art('ai-learning', 1308, 728),
    id: 'ai',
    stackedArtClassName: 'aspect-4/3 object-right',
    stackedClassName: 'bg-neutral-300',
    textClassName: 'xl:top-11.5 xl:left-11.5 xl:w-63',
    title: 'Personalized & AI-Powered Learning',
    titleSize: 'lg',
    tone: 'light',
  },
  crm: {
    art: art('crm', 1308, 728),
    description:
      "Manage prospective students, admissions inquiries, communication, and enrollment journeys through connected systems designed around your institution's needs.",
    id: 'crm',
    stackedArtClassName: 'aspect-4/3 object-right',
    stackedClassName: 'bg-neutral-300',
    textClassName: 'xl:top-23.5 xl:left-13.5 xl:w-72.5 xl:[&>h3]:max-w-64',
    title: 'Education CRM & Engagement Platforms',
    titleSize: 'md',
    tone: 'light',
  },
  lms: {
    art: art('lms', 918, 1466),
    description:
      'Centralize courses, learning materials, assignments, and student progress in learning environments built around your teaching model.',
    id: 'lms',
    stackedArtClassName: 'aspect-square object-bottom',
    stackedClassName: 'bg-neutral-50',
    textClassName: 'xl:top-10 xl:left-11.5 xl:w-97',
    title: 'Learning Management Platforms',
    titleSize: 'lg',
    tone: 'light',
  },
  mentorship: {
    art: art('mentorship', 918, 1466),
    description:
      'Connect students with educators and mentors through consultation booking, personalized guidance, application support, and ongoing communication',
    id: 'mentorship',
    stackedArtClassName: 'aspect-square object-bottom',
    stackedClassName: 'bg-neutral-200',
    textClassName: 'xl:top-13 xl:left-11.5 xl:w-95',
    title: 'Mentorship & Academic Guidance Platforms',
    titleSize: 'md',
    tone: 'light',
  },
  mobile: {
    art: art('mobile', 1308, 664),
    description:
      'Make learning accessible on the go with mobile-first experiences and interactive lessons.',
    id: 'mobile',
    stackedArtClassName: 'aspect-4/3 object-right',
    stackedClassName: 'bg-neutral-50',
    textClassName: 'xl:top-21 xl:left-13.5 xl:w-66 xl:[&>h3]:max-w-64',
    title: 'Educational Mobile Apps',
    titleSize: 'md',
    tone: 'light',
  },
  testPrep: {
    art: art('test-prep', 1308, 664),
    description:
      'Bring practice questions, mock exams, automated grading, and performance insights together to help students prepare effectively and track their progress.',
    id: 'test-prep',
    stackedArtClassName: 'aspect-4/3 object-right',
    stackedClassName: 'bg-info-1100',
    textClassName: 'xl:top-18 xl:left-9.5 xl:w-62',
    title: 'Test Preparation & Assessment Platforms',
    titleSize: 'md',
    tone: 'dark',
  },
} as const satisfies Record<string, EdtechSolution>;

export const EDTECH_SERVE_COPY = {
  description:
    'Built for the businesses shaping modern education. Every education business has a different approach to teaching, learning, and supporting students. We build the technology to fit yours.',
  title: 'Who We Serve',
} as const;

const serve = (name: string, alt: string, width: number, height: number) => ({
  alt,
  photo: { height, src: `${IMAGES}/serve/${name}.webp`, width },
});

export const EDTECH_SERVE_PANELS: readonly ServePanel[] = [
  {
    ...serve('schools', 'Students filling a university lecture hall', 713, 713),
    description:
      'Student portals, academic management systems, enrollment workflows, and connected learning environments.',
    id: 'schools',
    label: 'Schools and universities',
    title: 'Schools and universities',
  },
  {
    ...serve('startups', 'Student working on a laptop outside a university building', 1280, 720),
    description:
      'Building new learning models, digitizing educational experiences, integrating AI into learning, and scaling digital education platforms.',
    id: 'startups',
    label: 'EdTech startups and SaaS companies',
    title: 'EdTech startups and SaaS companies',
  },
  {
    ...serve(
      'test-prep',
      'Hand holding a phone showing a personalized learning profile',
      1200,
      968,
    ),
    description:
      'Test preparation platforms, practice environments, mock exams, performance tracking, and personalized learning.',
    id: 'test-prep',
    label: 'Test prep and tutoring institutes',
    title: 'Test prep and tutoring institutes',
  },
  {
    ...serve('mentorship', 'Mentor on a video call with a group of students', 650, 434),
    description:
      'Mentor matching, consultation booking, student guidance, and university application workflows.',
    id: 'mentorship',
    label: 'Mentorship and education consultancies',
    title: 'Mentorship and education consultancies',
  },
];
