import type { FaqCategory } from './closing-types';
import { CUSTOM_SOFTWARE_FAQ_ITEMS } from './faq-custom-software-content';

/** Heading and description shared by every FAQ section: the same on every page. */
export const FAQ_COPY = {
  description: 'Answers to common questions about setup, pricing, and how everything works.',
  titleAccent: 'Wondering',
  titleLead: 'Everything You’re',
} as const;

/** The home questions; the Edtech page shows the same ones. */
const HOME_FAQ_ITEMS = [
  {
    answer:
      "Our hourly rate falls between $35-$40. Full price of the project depends on the length of engagement and the resource experience required. After our no cost discovery workshop, we'll give you a fixed quote, no surprises later.",
    question: 'What does a project cost?',
    value: 'cost',
  },
  {
    answer:
      'We are spread across the globe which makes us cost effective. We provide you full coverage of whatever timezone you are in.',
    question: 'Where is the team and what hours do you overlap?',
    value: 'team',
  },
  {
    answer:
      'You do, from day one. Whatever work we do is work made for hire. The repository is yours and handover is documentation and a walkthrough rather than a negotiation.',
    question: 'Who owns the code and IP?',
    value: 'ownership',
  },
  {
    answer:
      'Absolutely. Staff augmentation is one of our engagement models where we become an extended part of your existing team and keep the ball rolling.',
    question: 'Can you work with our existing engineers?',
    value: 'engineers',
  },
  {
    answer:
      "Healthcare is our biggest focus, but we don't contain our scope there. We have worked with leading brands in PropTech and EdTech also. If your product doesn't fit those, please feel free to reach out instead of assuming it's a no.",
    question: 'Do you only do healthtech?',
    value: 'industries',
  },
  {
    answer:
      'An MVP typically ships in 8–12 weeks. Compliance-heavy builds (EHR, HL7+FHIR integrations, HIPAA workflows) run longer, 3–6 months. Book a no cost consultation to get the exact timeline.',
    question: 'How long does the build take?',
    value: 'timeline',
  },
  {
    answer:
      'Both. Our team of experts and our thought leadership advises on product strategy, technical roadmap, and compliance before writing a line of code, then stay in that advisory role through the build.',
    question: 'Do you build only, or do you offer consultation and guidance too?',
    value: 'consultation',
  },
] as const satisfies FaqCategory['items'];

/**
 * Every FAQ lives in one category. A page picks its category by id: `<FaqSection category="ai" />`.
 * To add a category, append an object here and use its id on the page that should show it.
 */
export const FAQ_CATEGORIES = [
  {
    id: 'home',
    items: HOME_FAQ_ITEMS,
    sectionId: 'faq',
  },
  {
    id: 'ai',
    items: [
      {
        answer:
          'We identify repetitive workflows, data-heavy processes, and decisions where AI can deliver measurable business value. Each opportunity is evaluated for feasibility and expected impact.',
        question: 'How do you identify the right AI opportunities for our business?',
        value: 'opportunities',
      },
      {
        answer:
          'We start with a proof of concept to test feasibility, output quality, and business value before committing to full-scale development.',
        question: 'How quickly can you validate an AI use case before full-scale development?',
        value: 'validate',
      },
      {
        answer:
          'Yes, we integrate AI solutions with existing databases, APIs, CRMs, ERPs, and third-party platforms. We assess your current architecture before defining the integration approach.',
        question: 'Can you work with our existing data and systems?',
        value: 'existing-systems',
      },
      {
        answer:
          "We implement role-based permissions, controlled data access, and safeguards across AI models, integrations, and infrastructure. Data governance and compliance requirements are addressed in line with your organization's policies.",
        question: 'How do you protect our data and control AI access?',
        value: 'security',
      },
      {
        answer:
          'We use retrieval-based grounding, output validation, and human review where needed. Retry mechanisms and fallback providers help maintain reliability.',
        question: 'How do you handle AI accuracy, hallucinations, and unexpected outputs?',
        value: 'accuracy',
      },
      {
        answer:
          'We are model-agnostic. Hosted LLM APIs, open models and custom-trained ML are chosen per task for accuracy, cost, latency and data-privacy needs.',
        question: 'Which AI models and platforms do you work with?',
        value: 'models',
      },
    ],
    sectionId: 'ai-faq',
  },
  {
    id: 'healthtech',
    items: [
      {
        answer:
          'Yes. Every healthtech platform we engineer adheres to strict HIPAA compliance: AES-256 encrypted PHI storage (at rest and in transit), role-based access control (RBAC), immutable automated audit logging, and signed Business Associate Agreements (BAAs) before a single line of code is written.',
        question: 'Is Staunch HIPAA compliant?',
        value: 'hipaa',
      },
      {
        answer:
          'Yes. Bliv is a GLP-1 telehealth platform we built end-to-end, from dynamic patient intake questionnaires to provider consultation and compounding pharmacy fulfillment. It is now generating 7-figure monthly sales.',
        question: 'Does Staunch build GLP-1 and telehealth platforms?',
        value: 'telehealth',
      },
      {
        answer:
          'Yes. AlphaSync, a platform we engineered, automates multi-state prescription routing, zero-inventory fulfillment, and direct-to-patient shipping for HRT, TRT, and peptide therapies nationwide.',
        question: 'Can Staunch handle prescription routing across multiple states?',
        value: 'routing',
      },
      {
        answer:
          'Yes. Specialized endocrinology, HRT/TRT, and peptide longevity clinics are a core vertical of our healthtech practice alongside GLP-1, telehealth, and chronic care management.',
        question: 'Does Staunch work with HRT, TRT, and peptide clinics specifically?',
        value: 'clinics',
      },
      {
        answer:
          'Yes. We build custom EHR/EMR integrations on FHIR and HL7 standards tailored directly to your infrastructure stack, avoiding brittle one-size-fits-all third-party connectors.',
        question: 'Can Staunch integrate with EHR/EMR systems using FHIR or HL7?',
        value: 'ehr',
      },
    ],
    sectionId: 'healthtech-faq',
  },
  {
    id: 'proptech',
    items: [
      {
        answer:
          'Custom real estate software across property search and listings, showing and booking systems, property management apps, investment analysis tools, inspection cost estimation, CRMs, portals, and SaaS products.',
        question: 'What types of real estate software does Staunch develop?',
        value: 'software-types',
      },
      {
        answer:
          'Cost depends on complexity, features, integrations, and timeline. An MVP costs less than a multi-role platform with advanced analytics and integrations. We scope priorities with you before estimating.',
        question: 'How much does custom real estate software development cost?',
        value: 'cost',
      },
      {
        answer:
          'Yes, from requirements and UX through development, testing, and launch. We prioritize essential features for a first release, then plan further development around real user feedback.',
        question: 'Can Staunch build an MVP for a PropTech startup?',
        value: 'mvp',
      },
      {
        answer:
          'Yes, depending on available APIs, access permissions, and technical requirements. We assess integration dependencies and limitations early.',
        question:
          'Can you integrate real estate software with MLS, CRM, and third-party platforms?',
        value: 'integrations',
      },
      {
        answer:
          'Through property data analysis, investment insights, document processing, customer support, recommendations, and task automation. We identify where AI adds practical value based on your data and goals, not AI for its own sake.',
        question: 'How can AI help real estate businesses?',
        value: 'ai',
      },
      {
        answer:
          'Yes, building new features, redesigning UX, integrating third-party services, fixing technical limitations, or preparing a platform to scale. We assess your current architecture and codebase first to see what to keep and what to change.',
        question: 'Can Staunch improve or extend an existing real estate platform?',
        value: 'extend',
      },
      {
        answer:
          'Depends on scope, integrations, complexity, and team size. An MVP may take a few weeks; larger platforms take longer. We set milestones upfront and work in cycles so you can review progress along the way.',
        question: 'How long does it take to develop custom real estate software?',
        value: 'timeline',
      },
    ],
    sectionId: 'proptech-faq',
  },
  {
    id: 'mobile-app',
    items: [
      {
        answer:
          'Our development rates range from $35–40/hour. The total cost depends on the app’s features, integrations, and complexity. We provide a cost breakdown before development begins.',
        question: 'How much does a mobile app usually cost?',
        value: 'cost',
      },
      {
        answer:
          'A typical MVP takes 4–8 weeks. Larger applications may take longer depending on the features, integrations, and project scope.',
        question: 'How long does it take to build a mobile app?',
        value: 'timeline',
      },
      {
        answer:
          'Yes. You own the source code, designs, and project deliverables, as outlined in our agreement.',
        question: 'Will we own the source code and everything built for the app?',
        value: 'ownership',
      },
      {
        answer:
          'It depends on your features, performance requirements, and budget. Native development suits deeper platform-specific requirements, while cross-platform development can reduce duplication when building for both Android and iOS.',
        question: 'Should we build a native app or use a cross-platform framework?',
        value: 'native',
      },
      {
        answer:
          'We test across real devices and OS versions, then prepare store listings, privacy disclosures, and release builds. We also handle submissions and app store review feedback.',
        question: 'How do you ensure the app works across devices and passes app store review?',
        value: 'testing',
      },
      {
        answer:
          'Yes. We review the existing codebase, architecture, and integrations before identifying issues and planning the transition.',
        question: 'Can you take over an app another development team started?',
        value: 'takeover',
      },
      {
        answer:
          'We provide ongoing bug fixes, performance monitoring, OS compatibility updates, maintenance, and feature development.',
        question: 'What happens after the app goes live?',
        value: 'support',
      },
    ],
    sectionId: 'mobile-app-faq',
  },
  {
    id: 'custom-software',
    items: CUSTOM_SOFTWARE_FAQ_ITEMS,
    sectionId: 'custom-software-faq',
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
