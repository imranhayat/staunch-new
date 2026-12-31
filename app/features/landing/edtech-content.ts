import { BOOK_CALL_URL } from '@/shared/site';

import type { ServePanel } from './industry-types';

const IMAGES = '/images/edtech';

export const EDTECH_HERO_COPY = {
  dashboard: {
    height: 1316,
    src: `${IMAGES}/hero-dashboard.webp`,
    srcSet: `${IMAGES}/hero-dashboard-1200.webp 1200w, ${IMAGES}/hero-dashboard.webp 1854w`,
    width: 1854,
  },
  description:
    'Digital classrooms, assessment engines, personalized learning platforms, we engineer the products powering modern education.',
  glow: { height: 433, src: `${IMAGES}/hero-glow.webp`, width: 373 },
  primaryCta: { href: BOOK_CALL_URL, label: 'Book a Discovery call' },
  secondaryCta: { href: '#edtech-case-studies', label: 'View our work' },
  title: 'Building the next generation of learning platforms',
} as const;

export const EDTECH_CASES_COPY = { title: 'Our Work' } as const;

export const EDTECH_SOLUTIONS_COPY = {
  description:
    'Every education business has a different approach to teaching, learning, and supporting students. We build the technology to fit yours.',
  title: 'EdTech Solutions We Build',
} as const;

/** Below 1280px every picture fades into the card colour at its top edge; the cards below tune that per picture. */
// Light-mode card washes below xl, taken from the designer's artifact (solid to 62%, then a soft fade).
const TEST_PREP_GRADIENT =
  'max-xl:bg-linear-to-b max-xl:from-haze-250 max-xl:from-62% max-xl:to-haze-50';
const VIRTUAL_GRADIENT =
  'max-xl:bg-linear-to-b max-xl:from-haze-150 max-xl:via-haze-100 max-xl:via-62% max-xl:to-haze-200';
const FADE_TOP = 'max-xl:mask-[linear-gradient(to_bottom,transparent,black_22%)]';
/** A picture shown whole on a phone: all four edges fade into the card. */
const FADE_ALL =
  'max-md:mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent),linear-gradient(to_bottom,transparent,black_14%,black_90%,transparent)] max-md:mask-intersect';
/** On a phone the picture is shown whole at 240px tall and centred. */
const WHOLE = `max-md:mx-auto max-md:h-60 max-md:w-auto max-md:max-w-full max-md:object-contain ${FADE_ALL}`;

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
    // Below 1280px the head stays in frame: keep the picture's top and fade only a sliver of it in light mode.
    stackedArtClassName:
      'aspect-square object-right-top max-md:aspect-auto max-md:h-55 md:max-xl:h-auto max-xl:mask-[linear-gradient(to_bottom,transparent,black_3%)] dark:max-xl:mask-[linear-gradient(to_bottom,transparent,black_22%)]',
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
    // The web app screen comes in from the right edge, as on desktop.
    stackedArtClassName: `aspect-9/10 object-right max-md:ml-auto max-md:aspect-auto max-md:h-75 max-md:w-[min(100%,--spacing(92))] md:max-xl:aspect-5/4 md:max-xl:h-auto ${FADE_TOP} max-md:mask-[linear-gradient(to_right,transparent,black_10%),linear-gradient(to_bottom,transparent,black_22%)] max-md:mask-intersect`,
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
    stackedArtClassName: `aspect-square object-bottom ${FADE_TOP} ${WHOLE}`,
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
    // The phone is cropped to the middle of the artwork so it sits right under the text; the ring runs out of the card's right edge, as on desktop.
    stackedArtClassName:
      'aspect-3/4 object-bottom max-xl:ml-auto max-xl:aspect-930/977 max-xl:h-auto max-xl:w-[84%] max-xl:object-[center_56%] md:max-xl:w-[92%] max-xl:mask-[linear-gradient(to_right,transparent,black_10%),linear-gradient(to_bottom,transparent,black_9%,black_94%,transparent)] max-xl:mask-intersect',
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
    stackedArtClassName: `aspect-square object-right ${FADE_TOP} max-md:aspect-736/920 ${WHOLE}`,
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
    stackedArtClassName: `aspect-square object-contain p-6 ${FADE_TOP} ${WHOLE}`,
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
    // The test cards sit in the right part of the artwork: enlarge and shift it so they span the card width.
    stackedArtClassName:
      'aspect-5/4 object-right max-xl:-mb-[12%] max-xl:-ml-[71%] max-xl:aspect-1324/679 max-xl:h-auto max-xl:w-[175%] max-xl:max-w-none max-xl:object-cover max-xl:mask-[linear-gradient(to_bottom,transparent,black_14%)]',
    stackedClassName: `bg-info-1100 ${TEST_PREP_GRADIENT} dark:bg-neutral-1850 dark:max-xl:bg-none`,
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
    stackedArtClassName: `aspect-3/2 object-right max-md:aspect-auto max-md:h-55 ${FADE_TOP}`,
    stackedClassName: `bg-info-soft ${VIRTUAL_GRADIENT} dark:bg-neutral-1850 dark:max-xl:bg-none`,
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
