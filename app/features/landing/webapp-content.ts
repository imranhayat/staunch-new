import { BOOK_CALL_URL } from '@/shared/site';
import type { CaseStat } from '@/shared/site/case-study';

const IMAGES = '/images/web-app';

export const WEB_APP_HERO_COPY = {
  description:
    'We design, build, and launch custom web applications that solve real business problems. From MVPs to complex platforms, our engineering team takes your product from planning to production.',
  primaryCta: { href: BOOK_CALL_URL, label: 'Discuss your Web App' },
  ridge: { height: 615, src: `${IMAGES}/hero-ridge.webp`, width: 2200 },
  screens: [
    { alt: 'Bliv product screen', src: `${IMAGES}/screen-bliv.webp` },
    { alt: 'BackOps product screen', src: `${IMAGES}/screen-backops.webp` },
    { alt: 'Instashowing product screen', src: `${IMAGES}/screen-instashowing.webp` },
    { alt: 'Wizard Bins & Auctions product screen', src: `${IMAGES}/screen-wizardbins.webp` },
  ],
  secondaryCta: { href: '#web-app-cases', label: 'View our work' },
  sky: { height: 1238, src: `${IMAGES}/hero-sky.webp`, width: 2200 },
  title: ['From idea to web app.', 'Without the long wait.'],
} as const;

export const WEB_APP_STATS: readonly CaseStat[] = [
  { accent: '+', caption: 'years of expertise', value: '9' },
  { accent: '+', caption: 'Web Apps Shipped', value: '30' },
  { accent: '+', caption: 'Raised by Clients', value: '$50M' },
];

export const WEB_APP_CTA = {
  action: { href: BOOK_CALL_URL, label: 'Book a Call' },
  title: 'Got a Web App Idea Ready to Build?',
} as const;

export interface ProcessArtPath {
  d: string;
  transform?: string;
}

const line = (d: string, transform?: string): ProcessArtPath => ({ d, transform });

export type ProcessTone = 'violet' | 'lilac' | 'tint' | 'pale';

export interface ProcessStage {
  /** SVG path data (viewBox 0 0 80 72) of the line drawing that draws itself in when the card opens. */
  art: readonly ProcessArtPath[];
  description: string;
  id: string;
  title: string;
  tone: ProcessTone;
}

export const WEB_APP_PROCESS_COPY = {
  description: 'Six clear stages, with our team making the decisions and AI speeding up the work.',
  title: 'Our Approach',
} as const;

/** What the Maintain stage says it watches over; each page names its own product. */
export type ProcessSubject = 'mobile app' | 'software' | 'web app';

function maintainText(subject: ProcessSubject) {
  return `We monitor the live ${subject}, diagnose issues, and feed each fix back into the next round of planning.`;
}

export const WEB_APP_PROCESS: readonly ProcessStage[] = [
  {
    art: [
      line('M60 24a20 20 0 1 1-40 0a20 20 0 1 1 40 0z'),
      line('M48 46a20 20 0 1 1-40 0a20 20 0 1 1 40 0z'),
      line('M72 46a20 20 0 1 1-40 0a20 20 0 1 1 40 0z'),
    ],
    description:
      'Every project starts with listening. We define the problem, shape the product strategy, and turn it into a clear brief, with AI speeding up the research.',
    id: 'plan',
    title: 'Plan',
    tone: 'violet',
  },
  {
    art: [line('M8 8h48v36H8zM24 28h48v36H24zM8 18h48M24 38h48')],
    description:
      'Requirements become user flows, edge cases, and a clickable prototype, shaped by our designers and your design system.',
    id: 'design',
    title: 'Design',
    tone: 'lilac',
  },
  {
    art: [
      line(
        'M40 4L6 66h68zM40 4v50M6 66l34-12 34 12M40 14L6 66M40 24L6 66M40 34L6 66M40 14L74 66M40 24L74 66M40 34L74 66',
      ),
    ],
    description:
      'Our engineers build with AI coding tools, keeping project rules and knowledge documented as they go.',
    id: 'build',
    title: 'Build',
    tone: 'tint',
  },
  {
    art: [line('M10 6h60v60H10zM10 26h60M10 46h60M30 6v60M50 6v60'), line('M15 56l4 4 7-8')],
    description:
      'Checks run throughout development, not only at the end, followed by QA and your acceptance review.',
    id: 'test',
    title: 'Test',
    tone: 'pale',
  },
  {
    art: [line('M4 34L76 6 52 66 36 48zM36 48L76 6M36 48l-4 18 11-10')],
    description:
      'Automated and AI-assisted reviews come first. Engineers sign off critical code before release and handover.',
    id: 'deploy',
    title: 'Deploy',
    tone: 'violet',
  },
  {
    art: [
      line('M50 36a10 10 0 1 1-20 0a10 10 0 1 1 20 0z'),
      line('M76 36a36 16 0 1 1-72 0a36 16 0 1 1 72 0z'),
      line('M76 36a36 16 0 1 1-72 0a36 16 0 1 1 72 0z', 'rotate(60 40 36)'),
      line('M76 36a36 16 0 1 1-72 0a36 16 0 1 1 72 0z', 'rotate(120 40 36)'),
    ],
    description: maintainText('web app'),
    id: 'maintain',
    title: 'Maintain',
    tone: 'lilac',
  },
];

/** The six stages with the Maintain text naming the page's product. */
export function processStages(subject: ProcessSubject): readonly ProcessStage[] {
  return WEB_APP_PROCESS.map((stage) =>
    stage.id === 'maintain' ? { ...stage, description: maintainText(subject) } : stage,
  );
}
