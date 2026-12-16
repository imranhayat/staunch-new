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
} as const;

/** Ticks in each card's meter. */
export const CAPABILITY_METER_TICKS = 41;

/**
 * The dial's highlighted tick starts at the far left tick and steps this many ticks per card, ending on the
 * second tick from the right: the outermost right ticks sit above the section's top edge and would be clipped.
 */
export const DIAL_START_TICK = 40;
export const DIAL_TICKS_PER_CARD = 3.8;

export const AI_CAPABILITIES: readonly Capability[] = [
  {
    description:
      'Coordinate specialized AI agents, APIs, and business systems to execute complex workflows through intelligent task routing, handoffs, and conditional actions.',
    filled: 4,
    id: 'agentic-orchestration',
    title: 'Agentic Orchestration Systems',
  },
  {
    description:
      'Equip AI agents with tool access, persistent context, execution controls, and recovery mechanisms for reliable production performance.',
    filled: 7,
    id: 'agentic-harness',
    title: 'Agentic Harness Engineering',
  },
  {
    description:
      'Integrate and customize LLMs with business-specific context, structured outputs, and performance optimization to power intelligent software applications.',
    filled: 11,
    id: 'applied-llm',
    title: 'Applied LLM Engineering',
  },
  {
    description:
      'Extract, interpret, validate, and structure information from complex documents using vision models and custom-trained ML. Reduce manual review and produce consistent, decision-ready outputs.',
    filled: 15,
    id: 'document-processing',
    title: 'Intelligent Document Processing',
    compactTitle: true,
  },
  {
    description:
      'Domain-specific ML models trained on real business data to interpret unstructured information, identify patterns, and generate localized estimates. Deliver greater accuracy on specialized tasks than generic, off-the-shelf models.',
    filled: 19,
    id: 'machine-learning',
    title: 'Machine Learning Solutions',
    compactTitle: true,
  },
  {
    description:
      'Connected AI workflows that handle multi-step tasks, validate outputs, manage exceptions, and route decisions for human review. Reduce operational bottlenecks and increase capacity without proportionally increasing manual effort.',
    filled: 22,
    id: 'process-automation',
    title: 'Intelligent Process Automation',
    compactTitle: true,
  },
  {
    description:
      'Production-ready AI integrations supported by queued processing, retries, fallback providers, and structured data handling. Keep AI applications reliable as workloads, integrations, and business requirements grow.',
    filled: 26,
    id: 'ai-infrastructure',
    title: 'AI Engineering & Infrastructure',
    compactTitle: true,
  },
  {
    description:
      "AI-powered replicas that learn from a person's knowledge, communication patterns, and content to generate consistent, personalized interactions. Extend individual expertise and maintain consistent communication without requiring their involvement in every interaction.",
    filled: 30,
    id: 'digital-twins',
    title: 'AI Clones & Digital Twins',
    compactTitle: true,
  },
  {
    description:
      'AI applications that generate reports, business documents, estimates, and content using LLMs and specialized model pipelines. Accelerate content and document production while maintaining consistent output quality.',
    filled: 34,
    id: 'generative-ai',
    title: 'Generative AI Development',
  },
  {
    description:
      'Knowledge-grounded AI systems that retrieve relevant information from internal documents, databases, and connected knowledge sources before generating responses. Give teams faster access to reliable business information without manually searching multiple systems.',
    filled: 37,
    id: 'rag',
    title: 'RAG & Knowledge-Based AI',
    compactTitle: true,
  },
  {
    description:
      'AI agents that connect with CRMs and business systems to retrieve records, execute actions, and generate documents through natural language. Automate business operations while keeping sensitive actions under controlled human oversight.',
    filled: 41,
    id: 'agentic-business-systems',
    title: 'Agentic AI & Business Systems',
    compactTitle: true,
  },
];
