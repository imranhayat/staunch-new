import { BOOK_CALL_URL } from '@/shared/site';

export const AI_HERO_COPY = {
  description:
    'We build AI systems that take on real business work, automate complex workflows, and deliver measurable operational outcomes.',
  primaryCta: { href: BOOK_CALL_URL, label: 'Discuss your AI project' },
  secondaryCta: { href: '#ai-case-studies', label: 'View our work' },
  titleAccent: 'Build AI that works.',
  titleLead: 'Move beyond AI that answers.',
} as const;
