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
    <section className={cn('bg-site-bg-dark pt-[130px] pb-[130px] text-site-bg-light', className)}>
      <CaseContainer>
        <PanelAccordion
          heading={
            <CaseSectionHeading
              className="mb-9"
              intro={intro}
              title={title}
              titleClassName="text-[length:clamp(36px,5vh,50px)] leading-[1.21]"
            />
          }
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
