import type { FaqCategory } from './closing-types';

/** Heading and description shared by every FAQ section. */
const FAQ_COPY = {
  description: 'Answers to common questions about setup, pricing, and how everything works.',
  titleAccent: 'Wondering',
  titleLead: 'Everything You’re',
} as const;

/**
 * Every FAQ lives in one category. A page picks its category by id: `<FaqSection category="ai" />`.
 * To add a category, append an object here and use its id on the page that should show it.
 */
export const FAQ_CATEGORIES = [
  {
    copy: FAQ_COPY,
    id: 'home',
    items: [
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
    ],
    openFirst: true,
    sectionId: 'faq',
  },
  {
    copy: FAQ_COPY,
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
    ],
    openFirst: true,
    sectionId: 'ai-faq',
  },
  {
    copy: FAQ_COPY,
    id: 'healthtech',
    items: [
      {
        answer:
          'Yes. Every healthtech platform we engineer adheres to strict HIPAA compliance: AES256 encrypted PHI storage (at rest and in transit), rolebased access control (RBAC), immutable automated audit logging, and signed Business Associate Agreements (BAAs) before a single line of code is written.',
        question: 'Is Staunch HIPAA compliant?',
        value: 'hipaa',
      },
      {
        answer:
          'Yes. Bliv, our GLP-1 and obesity care platform, covers clinical intake, provider matching, multistate pharmacy fulfillment, and a patient portal. We build the same building blocks for your own telehealth brand.',
        question: 'Does Staunch build GLP1 and telehealth platforms?',
        value: 'telehealth',
      },
      {
        answer:
          'Yes. We build the prescription routing layer that matches each order to a licensed provider and pharmacy by state, with compliance checks and an audit trail at every handoff.',
        question: 'Can Staunch handle prescription routing across multiple states?',
        value: 'routing',
      },
      {
        answer:
          'Yes. We give HRT, TRT, and peptide clinics the compliance and logistics layer they need to scale without extra headcount, from intake and lab ordering to refills and delivery.',
        question: 'Does Staunch work with HRT, TRT, & peptide clinics specifically?',
        value: 'clinics',
      },
      {
        answer:
          'Yes. We integrate with EHR and EMR systems through FHIR and HL7 interfaces, so patient records, orders, and results flow between your platform and the systems providers already use.',
        question: 'Can Staunch integrate with EHR/EMR systems using FHIR or HL7?',
        value: 'ehr',
      },
      {
        answer:
          'Fixed Price fits a defined scope: after a no cost discovery workshop you get one quote with no surprises. Dedicated Engineers fit evolving products: engineers join your team full time and work from your roadmap.',
        question: 'What is the difference between Fixed Price and Dedicated Engineers?',
        value: 'engagement',
      },
    ],
    openFirst: true,
    sectionId: 'healthtech-faq',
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
