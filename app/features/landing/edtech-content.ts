import { BOOK_CALL_URL } from '@/shared/site';

import { EDTECH_CASES } from './industry-content';
import type { CaseStudy, ServePanel } from './industry-types';

const IMAGES = '/images/edtech';

export const EDTECH_HERO_COPY = {
  dashboard: { height: 1316, src: `${IMAGES}/hero-dashboard.webp`, width: 1854 },
  description:
    'Digital classrooms, assessment engines, personalized learning platforms, we engineer the products powering modern education.',
  glow: { height: 433, src: `${IMAGES}/hero-glow.webp`, width: 373 },
  primaryCta: { href: BOOK_CALL_URL, label: 'Book a Discovery call' },
  secondaryCta: { href: '#edtech-case-studies', label: 'View our work' },
  title: 'Building the next generation of learning platforms',
} as const;

export const EDTECH_PAGE_CASES: readonly CaseStudy[] = EDTECH_CASES;

export const EDTECH_CASES_COPY = { title: 'Our Work' } as const;

export const EDTECH_SOLUTIONS_COPY = {
  description:
    'Every education business has a different approach to teaching, learning, and supporting students. We build the technology to fit yours.',
  title: 'EdTech Solutions We Build',
} as const;

export interface EdtechSolution {
  art: { height: number; src: string; width: number };
  /** Where the picture sits in the card at 1280px and up. */
  artClassName: string;
  /** Copy under the title. */
  description?: string;
  /** Glass frame around the card: `dark` is near black, `light` is a soft grey with a visible edge. */
  frame: 'dark' | 'light';
  id: string;
  /** Colour behind the text and picture (the card's inner box). */
  stackedClassName: string;
  /** Which part of the picture stays visible when it is cropped (stacked layout). */
  stackedArtClassName: string;
  /** Where the text sits over the picture at 1280px and up. */
  textClassName: string;
  title: string;
  /** Title size: `md` is 24px, `lg` is 36px. */
  titleSize: 'lg' | 'md';
  /** `light` cards hold dark text; the Test Preparation card holds white text. */
  tone: 'dark' | 'light';
}

const art = (name: string, width: number, height: number) => ({
  height,
  src: `${IMAGES}/solutions/${name}.webp`,
  width,
});

export const EDTECH_SOLUTIONS = {
  ai: {
    art: art('ai-learning', 1324, 742),
    artClassName: 'xl:inset-x-0 xl:bottom-0',
    description:
      'Make learning more responsive with AI tutors, intelligent feedback, adaptive learning paths, and recommendations tailored to individual student needs.',
    frame: 'light',
    id: 'ai',
    stackedArtClassName: 'aspect-square object-right',
    stackedClassName: 'bg-neutral-300 dark:bg-neutral-1850',
    textClassName: 'xl:top-10 xl:left-10 xl:w-65',
    title: 'Personalized & AI-Powered Learning',
    titleSize: 'lg',
    tone: 'light',
  },
  crm: {
    art: art('crm', 900, 900),
    artClassName: 'xl:top-1/2 xl:right-0 xl:w-92.5 xl:-translate-y-1/2',
    description:
      "Manage prospective students, admissions inquiries, communication, and enrollment journeys through connected systems designed around your institution's needs.",
    frame: 'dark',
    id: 'crm',
    stackedArtClassName: 'aspect-9/10 object-right',
    stackedClassName: 'bg-neutral-300 dark:bg-neutral-1850',
    textClassName: 'xl:top-1/2 xl:left-12 xl:w-72.5 xl:-translate-y-1/2 xl:[&>h3]:max-w-64',
    title: 'Education CRM & Engagement Platforms',
    titleSize: 'md',
    tone: 'light',
  },
  lms: {
    art: art('lms', 940, 940),
    artClassName: 'xl:bottom-0 xl:left-1/2 xl:w-117.5 xl:-translate-x-1/2',
    description:
      'Centralize courses, learning materials, assignments, and student progress in learning environments built around your teaching model.',
    frame: 'light',
    id: 'lms',
    stackedArtClassName: 'aspect-square object-bottom',
    stackedClassName: 'bg-neutral-150 dark:bg-neutral-1850',
    textClassName: 'xl:top-9 xl:left-10 xl:w-97',
    title: 'Learning Management Platforms',
    titleSize: 'lg',
    tone: 'light',
  },
  mentorship: {
    art: art('mentorship', 930, 1480),
    artClassName: 'xl:inset-x-0 xl:-bottom-23.5',
    description:
      'Connect students with educators and mentors through consultation booking, personalized guidance, application support, and ongoing communication',
    frame: 'dark',
    id: 'mentorship',
    stackedArtClassName: 'aspect-3/4 object-bottom',
    stackedClassName: 'bg-neutral-200 dark:bg-neutral-1850',
    textClassName: 'xl:top-12 xl:left-10 xl:w-95',
    title: 'Mentorship & Academic Guidance Platforms',
    titleSize: 'md',
    tone: 'light',
  },
  mobile: {
    art: art('mobile', 736, 920),
    artClassName: 'xl:top-1/2 xl:left-[calc(50%+--spacing(40))] xl:w-67.5 xl:-translate-1/2',
    description:
      'Make learning accessible on the go with mobile-first experiences and interactive lessons.',
    frame: 'dark',
    id: 'mobile',
    stackedArtClassName: 'aspect-square object-right',
    stackedClassName: 'bg-neutral-50 dark:bg-neutral-1850',
    textClassName: 'xl:top-19 xl:left-12 xl:w-66 xl:[&>h3]:max-w-64',
    title: 'Educational Mobile Apps',
    titleSize: 'md',
    tone: 'light',
  },
  studentInfo: {
    art: art('student-info', 522, 552),
    artClassName: 'xl:top-1/2 xl:left-87.5 xl:w-43.5 xl:-translate-y-1/2 xl:p-0',
    description:
      'Connect student records, enrollment, academic activities, and administrative workflows to make education operations easier to manage.',
    frame: 'light',
    id: 'student-info',
    stackedArtClassName: 'aspect-square object-contain p-6',
    stackedClassName: 'bg-primary-soft dark:bg-neutral-1850',
    textClassName: 'xl:top-9 xl:left-10 xl:w-70.5 xl:[&>h3]:max-w-63',
    title: 'Student Information & Management Systems',
    titleSize: 'md',
    tone: 'light',
  },
  testPrep: {
    art: art('test-prep', 1324, 679),
    artClassName: 'xl:top-1/2 xl:left-0 xl:w-full xl:-translate-y-1/2',
    description:
      'Bring practice questions, mock exams, automated grading, and performance insights together to help students prepare effectively and track their progress.',
    frame: 'dark',
    id: 'test-prep',
    stackedArtClassName: 'aspect-5/4 object-right',
    stackedClassName: 'bg-info-1100 dark:bg-neutral-1850',
    textClassName: 'xl:top-16 xl:left-8 xl:w-62',
    title: 'Test Preparation & Assessment Platforms',
    titleSize: 'md',
    tone: 'dark',
  },
  virtualLearning: {
    art: art('virtual-learning', 1146, 560),
    artClassName: 'xl:inset-0 xl:h-full xl:object-cover',
    description:
      'Create engaging online learning experiences with live instruction, interactive sessions, collaborative tools, and seamless communication between students and educators.',
    frame: 'light',
    id: 'virtual-learning',
    stackedArtClassName: 'aspect-3/2 object-right',
    stackedClassName: 'bg-info-soft dark:bg-neutral-1850',
    textClassName: 'xl:top-9 xl:left-10 xl:w-72.5',
    title: 'Virtual Learning Environments',
    titleSize: 'md',
    tone: 'light',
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
