import { BOOK_CALL_URL } from '@/shared/site';

export interface Capability {
  /** Figma sets the longer titles at 23px so they stay on one line. */
  compactTitle?: boolean;
  description: string;
  id: string;
  /** How many of the meter's ticks are lit: the meter grows card by card. */
  filled: number;
  title: string;
}

export const AI_CAPABILITIES_COPY = {
  carouselLabel: 'Capabilities',
  cta: { href: BOOK_CALL_URL, label: 'Book Discovery Call' },
  eyebrow: 'Our Capabilities',
  next: 'Next capability',
  previous: 'Previous capability',
  title: 'Our AI Capabilities',
} as const;

/** Ticks in each card's meter. */
export const CAPABILITY_METER_TICKS = 41;

/**
 * The dial's highlighted tick starts at the far left tick and steps this many ticks per card, ending on the
 * second tick from the right: the outermost right ticks sit above the section's top edge and would be clipped.
 */
export const DIAL_START_TICK = 40;
export const DIAL_TICKS_PER_CARD = 6.3;

export const AI_CAPABILITIES: readonly Capability[] = [
  {
    description:
      'Coordinate specialized AI agents, APIs, and business systems to execute complex workflows through intelligent task routing, handoffs, and conditional actions.',
    filled: 6,
    id: 'agentic-orchestration',
    title: 'Agentic Orchestration Systems',
  },
  {
    description:
      'Equip AI agents with tool access, persistent context, execution controls, and recovery mechanisms for reliable production performance.',
    filled: 12,
    id: 'agentic-harness',
    title: 'Agentic Harness Engineering',
  },
  {
    description:
      'Integrate and customize LLMs with business-specific context, structured outputs, and performance optimization to power intelligent software applications.',
    filled: 18,
    id: 'applied-llm',
    title: 'Applied LLM Engineering',
  },
  {
    description:
      'Extract, interpret, validate, and structure information from complex documents using vision models and custom-trained ML. Reduce manual review and produce consistent, decision-ready outputs.',
    filled: 24,
    id: 'document-processing',
    title: 'Intelligent Document Processing',
    compactTitle: true,
  },
  {
    description:
      'Domain-specific ML models trained on real business data to interpret unstructured information, identify patterns, and generate localized estimates. Deliver greater accuracy on specialized tasks than generic, off-the-shelf models.',
    filled: 30,
    id: 'machine-learning',
    title: 'Machine Learning Solutions',
    compactTitle: true,
  },
  {
    description:
      'Connected AI workflows that handle multi-step tasks, validate outputs, manage exceptions, and route decisions for human review. Reduce operational bottlenecks and increase capacity without proportionally increasing manual effort.',
    filled: 36,
    id: 'process-automation',
    title: 'Intelligent Process Automation',
    compactTitle: true,
  },
  {
    description:
      "AI-powered replicas that learn from a person's knowledge, communication patterns, and content to generate consistent, personalized interactions. Extend individual expertise and maintain consistent communication without requiring their involvement in every interaction.",
    filled: 41,
    id: 'digital-twins',
    title: 'AI Clones & Digital Twins',
    compactTitle: true,
  },
];
