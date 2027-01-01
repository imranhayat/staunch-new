import { cn } from '@/shared/lib/utils';
import { RecedeStack } from '@/shared/motion/scroll';

import type { CaseStudy } from '../../industry-types';
import { CaseStudyCard } from './CaseStudyCard';

/** Each case pins a little lower than the one before; the base and the cap come from `.case-stack`. */
const caseStickyTop = (index: number) =>
  `min(calc(var(--case-stack-top) + ${index * 20}px), var(--case-stack-cap))`;

interface CaseStudyStackProps {
  cases: readonly CaseStudy[];
  className: string;
  /** Phone covers as a short band with the text below it (the service pages). */
  shortPhoneArt?: boolean;
}

/** The case study cards of an industry or service page: a stack that recedes as the next card arrives. */
export function CaseStudyStack({ cases, className, shortPhoneArt }: CaseStudyStackProps) {
  return (
    <RecedeStack
      className={cn('case-stack', shortPhoneArt && 'case-stack-flush', className)}
      items={cases.map((study) => ({
        content: <CaseStudyCard shortPhoneArt={shortPhoneArt} study={study} />,
        id: study.id,
      }))}
      stickyTop={caseStickyTop}
      veilClassName="rounded-5xl"
    />
  );
}
