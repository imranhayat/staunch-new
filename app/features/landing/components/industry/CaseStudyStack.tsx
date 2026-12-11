import { StackCards } from '@/shared/motion/scroll';

import type { CaseStudy } from '../../industry-types';
import { CaseStudyCard } from './CaseStudyCard';

interface CaseStudyStackProps {
  studies: readonly CaseStudy[];
}

export function CaseStudyStack({ studies }: CaseStudyStackProps) {
  return (
    <StackCards
      cardHeightClassName="h-[760px] md:h-[825px]"
      items={studies.map((study) => ({
        content: <CaseStudyCard study={study} />,
        id: study.id,
      }))}
      spacingClassName="mb-10"
      stickyTop={(index) => 16 + index * 12}
    />
  );
}
