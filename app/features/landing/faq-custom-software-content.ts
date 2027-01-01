import type { FaqCategory } from './closing-types';

export const CUSTOM_SOFTWARE_FAQ_ITEMS = [
  {
    answer:
      'Our hourly rate is $35-40. The total cost depends on the project scope, features, and integrations involved. We’ll estimate the effort before development starts.',
    question: 'How much does custom software development cost?',
    value: 'cost',
  },
  {
    answer:
      'Most MVPs take 4–12 weeks, depending on scope, features, and integrations. Larger systems may take longer, and we’ll establish a timeline before development begins.',
    question: 'How long does it take to build custom software?',
    value: 'timeline',
  },
  {
    answer:
      'Yes, subject to the agreed contract terms. We define code ownership, intellectual property rights, and repository access upfront so there are no surprises later.',
    question: 'Do we own the source code once the project is complete?',
    value: 'ownership',
  },
  {
    answer:
      'If an existing product covers most of your needs, configuring it may be the better option. Custom software makes more sense when your workflows, integrations, or business requirements go beyond what those products support.',
    question: 'When does custom software make more sense than an off-the-shelf product?',
    value: 'off-the-shelf',
  },
  {
    answer:
      'Yes. We work with existing APIs, databases, CRMs, ERPs, and other business systems. We’ll assess what’s already in place and plan the integrations around your current infrastructure.',
    question: 'Can you connect the software with our existing systems?',
    value: 'integrations',
  },
  {
    answer:
      'Yes. We first review the existing codebase, architecture, documentation, and outstanding issues. From there, we identify what can be retained, what needs fixing, and what should be rebuilt.',
    question: 'Can you take over software another development team has already built?',
    value: 'takeover',
  },
  {
    answer:
      'We’ll stay connected through Slack for regular updates, quick feedback, and transparent communication throughout development. You’ll also have sprint reviews and working demos to track progress and share input.',
    question: 'How will we know the project is on track?',
    value: 'progress',
  },
] as const satisfies FaqCategory['items'];
