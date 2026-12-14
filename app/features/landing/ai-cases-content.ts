import { pickCaseStudies } from './case-studies';

export const AI_CASES_COPY = {
  description:
    'Explore how we apply AI to solve real business problems, build smarter software products, and deliver measurable results across industries.',
  title: 'Engineering AI for Real-World Impact',
} as const;

export const AI_CASES = pickCaseStudies(['backops', 'writenow', 'repairpricer', 'fiverr']);
