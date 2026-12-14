import type { FaqCategory } from './closing-types';

/**
 * Every FAQ lives in one category. A page picks its category by id: `<FaqSection category="ai" />`.
 * To add a category, append an object here and use its id on the page that should show it.
 */
export const FAQ_CATEGORIES = [
  {
    copy: {
      description: 'Answers to common questions about setup, pricing, and how everything works.',
      titleAccent: 'Wondering',
      titleLead: 'Everything You’re',
    },
    id: 'home',
    items: [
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
    ],
    openFirst: true,
    sectionId: 'faq',
  },
  {
    copy: {
      description: 'Answers to common questions about setup, pricing, and how everything works.',
      titleAccent: 'Answers',
      titleLead: 'Straight',
    },
    // Figma has the questions only; the answers are drafts for the owner to confirm.
    id: 'ai',
    items: [
      {
        answer:
          'We start with a discovery call and a short review of your workflows and data. Candidate use cases are ranked by business value, feasibility and risk, and we agree on the one or two worth validating first.',
        question: 'How do you identify the right AI opportunities for our business?',
        value: 'opportunities',
      },
      {
        answer:
          'Most use cases are tested with a working prototype on your own data, usually within a few weeks, so you see real results before committing to full-scale development.',
        question: 'How quickly can you validate an AI use case before full-scale development?',
        value: 'validate',
      },
      {
        answer:
          'Yes. We connect to your CRMs, databases and internal tools through their APIs and work with the data where it already lives, instead of asking you to migrate.',
        question: 'Can you work with our existing data and systems?',
        value: 'existing-systems',
      },
      {
        answer:
          'Yes. We build around your data and business rules, using retrieval, fine-tuning or custom-trained models where each one fits, so outputs reflect how your business actually works.',
        question: 'Can you build AI solutions around our proprietary data and business logic?',
        value: 'proprietary',
      },
      {
        answer:
          'Access is scoped by role, and AI components only see the data they need. Encryption, audit logging and your compliance requirements, such as HIPAA, are designed in from the first step.',
        question: 'How do you protect our data and control AI access?',
        value: 'security',
      },
      {
        answer:
          'We ground outputs in your data, check them against structured rules, and send low-confidence results to human review. Evaluations run before launch and keep running afterwards.',
        question: 'How do you handle AI accuracy, hallucinations, and unexpected outputs?',
        value: 'accuracy',
      },
      {
        answer:
          'We are model-agnostic. Hosted LLM APIs, open models and custom-trained ML are chosen per task for accuracy, cost, latency and data-privacy needs.',
        question: 'Which AI models and platforms do you work with?',
        value: 'models',
      },
      {
        answer:
          'After discovery we send a scoped plan with milestones and a fixed estimate. Delivery runs in short iterations with working demos, so you can steer along the way.',
        question: 'How is an AI project scoped, priced, and delivered?',
        value: 'scope',
      },
      {
        answer:
          'We offer monitoring and ongoing improvement after launch. You own the code and the IP, the same as on every Staunch project.',
        question: 'What happens after the AI system launches, and who owns the resulting IP?',
        value: 'after-launch',
      },
    ],
    openFirst: false,
    sectionId: 'ai-faq',
  },
] as const satisfies readonly FaqCategory[];

export type FaqCategoryId = (typeof FAQ_CATEGORIES)[number]['id'];

export function getFaqCategory(id: FaqCategoryId): FaqCategory {
  const category = FAQ_CATEGORIES.find((entry) => entry.id === id);

  if (!category) {
    throw new Error(`Unknown FAQ category: ${id}`);
  }

  return category;
}
