import { cn } from '@/shared/lib/utils';
import { PanelAccordion } from '@/shared/motion/reveal/panel-accordion';

import { CaseContainer } from './CaseContainer';
import { CaseImg } from './CaseImg';
import { CaseSectionHeading } from './CaseSectionHeading';
import type { CaseImage } from './types';

export type ChallengePanel = {
  image: CaseImage;
  text: string;
  title: string;
};

export type ChallengePanelsProps = {
  title?: string;
  intro: string;
  panels: readonly ChallengePanel[];
  className?: string;
};

/** The Challenge as a pinned accordion: scroll or click to open one tall panel at a time. */
export function ChallengePanels({
  className,
  intro,
  panels,
  title = 'The Challenge',
}: ChallengePanelsProps) {
  return (
    <section
      className={cn(
        'bg-black pt-(--section-gap) pb-0 text-white [&_[data-accordion-row]:last-child]:border-b-0',
        className,
      )}
    >
      <CaseContainer>
        <PanelAccordion
          heading={<CaseSectionHeading className="mb-9" intro={intro} title={title} />}
          panels={panels.map((panel, index) => ({
            id: panel.title,
            image: (
              <CaseImg
                className="size-full object-cover"
                image={panel.image}
                priority={index === 0}
              />
            ),
            label: panel.title,
            tag: `${String(index + 1).padStart(2, '0')} / ${String(panels.length).padStart(2, '0')}`,
            text: panel.text,
            title: panel.title,
          }))}
        />
      </CaseContainer>
    </section>
  );
}
