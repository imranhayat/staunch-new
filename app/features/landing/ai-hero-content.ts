import { BOOK_CALL_URL } from '@/shared/site';

export const AI_HERO_COPY = {
  description:
    'We build AI systems that take on real business work, automate complex workflows, and deliver measurable operational outcomes.',
  primaryCta: { href: BOOK_CALL_URL, label: 'Book a discovery call' },
  secondaryCta: { href: '#ai-case-studies', label: 'View our work' },
  titleAccent: 'Build AI that works.',
  titleLead: 'Move beyond AI that answers.',
} as const;

export const AI_HERO_MEDIA = {
  /** The robot's screen without its eyes, placed over the photo as a share of the photo's size. */
  face: {
    height: 7.838,
    imageHeight: 108,
    imageWidth: 226,
    left: 41.875,
    src: '/images/ai/hero-robot-screen.webp',
    top: 52.54,
    width: 14.125,
  },
  glow: { height: 167, src: '/images/ai/hero-glow.webp', width: 1600 },
  robot: { height: 1378, src: '/images/ai/hero-robot.webp', width: 1600 },
} as const;
