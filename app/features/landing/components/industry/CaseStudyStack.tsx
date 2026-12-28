import { RecedeStack } from '@/shared/motion/scroll';

import type { CaseStudy } from '../../industry-types';
import { CaseStudyCard } from './CaseStudyCard';

/** Each case pins a little lower than the one before, centred in the viewport. */
const caseStickyTop = (index: number) => `calc(max(24px, (100vh - 825px) / 2) + ${index * 20}px)`;

interface CaseStudyStackProps {
  cases: readonly CaseStudy[];
  className: string;
}

/** The case study cards of an industry or service page: a stack that recedes as the next card arrives. */
export function CaseStudyStack({ cases, className }: CaseStudyStackProps) {
  return (
    <RecedeStack
      className={className}
      items={cases.map((study) => ({
        content: <CaseStudyCard study={study} />,
        id: study.id,
      }))}
      stickyTop={caseStickyTop}
      veilClassName="rounded-5xl"
    />
  );
}
