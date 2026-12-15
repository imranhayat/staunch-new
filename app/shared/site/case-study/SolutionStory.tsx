import { cn } from '@/shared/lib/utils';
import { VideoLoop } from '@/shared/motion/media/video-loop';
import { MobileAccordionMedia } from '@/shared/motion/reveal/mobile-accordion';
import { PinnedStory, type PinnedStoryStep } from '@/shared/motion/scroll/pinned-story';

import { CaseContainer } from './CaseContainer';
import { CaseImg } from './CaseImg';
import { CaseSectionHeading } from './CaseSectionHeading';
import { type FlowStep, StoryFlowDiagram } from './StoryFlowDiagram';
import type { CaseCopy, CaseImage, CaseVideo } from './types';

export type SolutionStepMedia =
  | { image: CaseImage; kind: 'image' }
  | { kind: 'video'; video: CaseVideo }
  | { images: readonly [CaseImage, CaseImage]; kind: 'pair' }
  | { kind: 'flow'; steps: readonly [FlowStep, FlowStep, FlowStep] };

export type SolutionStep = {
  copy: CaseCopy;
  id: string;
  media: SolutionStepMedia;
  title: string;
};

export type SolutionStoryProps = {
  title?: string;
  intro: string;
  steps: readonly SolutionStep[];
  /** Classes for the highlighted phrase (background and text colour). */
  markClassName: string;
  /** Share of the width taken by the media on wide screens. */
  mediaShare?: number;
  /** Width over height of the media frame; leave out to fill the stage. */
  mediaAspect?: number;
  scrollPerStep?: number;
  stageClassName?: string;
  /** Extra classes for the heading block, e.g. a top margin. */
  headingClassName?: string;
  /** Extra classes for each step title, e.g. a different face. */
  titleClassName?: string;
  /** Extra classes for each step paragraph. */
  paragraphClassName?: string;
  className?: string;
};

function StepParagraph({
  className,
  copy,
  markClassName,
  wide,
}: {
  className?: string;
  copy: CaseCopy;
  markClassName: string;
  wide?: boolean;
}) {
  const { after, before, mark } = copy;

  return (
    <p
      className={cn(
        'mt-[18px] mb-0 max-w-[460px] text-[18px] leading-[1.6] text-site-cs-text-soft',
        wide && 'max-w-none',
        className,
      )}
    >
      {before}
      <span className={cn('rounded-[4px] px-1.5 py-px box-decoration-clone', markClassName)}>
        {mark}
      </span>
      {after}
    </p>
  );
}

function StepCopy({
  badge,
  index,
  markClassName,
  paragraphClassName,
  step,
  titleClassName,
  total,
}: {
  badge: boolean;
  index: number;
  markClassName: string;
  paragraphClassName?: string;
  step: SolutionStep;
  titleClassName?: string;
  total: number;
}) {
  return (
    <>
      {badge ? (
        <div className="mb-4 flex size-6 items-center justify-center rounded-full bg-site-cs-badge-dark text-[10px] text-site-cs-flow-label">
          {String(index + 1).padStart(2, '0')}
        </div>
      ) : (
        <div className="mb-6 font-site-mono text-[13px] leading-none font-medium text-site-cs-text-faint">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
      )}
      <h3
        className={cn(
          'm-0 text-[clamp(30px,3.2vw,46px)] leading-[1.12] font-normal tracking-[-0.035em] text-site-bg-light',
          titleClassName,
        )}
      >
        {step.title}
      </h3>
      <StepParagraph
        className={paragraphClassName}
        copy={step.copy}
        markClassName={markClassName}
        wide={badge}
      />
    </>
  );
}

function StepMedia({ media, priority }: { media: SolutionStepMedia; priority: boolean }) {
  switch (media.kind) {
    case 'image':
      return <CaseImg className="size-full object-cover" image={media.image} priority={priority} />;
    case 'video':
      return (
        <VideoLoop
          className="object-[50%_53%]"
          poster={media.video.poster}
          preload="none"
          src={media.video.src}
        />
      );
    case 'pair':
      return (
        <div className="flex size-full gap-3">
          {media.images.map((image) => (
            <div
              className="min-w-0 flex-1 overflow-hidden rounded-[28px] bg-site-cs-stage"
              key={image.src}
            >
              <CaseImg className="size-full object-cover" image={image} />
            </div>
          ))}
        </div>
      );
    case 'flow':
      return <StoryFlowDiagram steps={media.steps} />;
  }
}

/** The Solution: pinned story, one step at a time, each with its picture, video, pair of pictures or flow diagram. */
export function SolutionStory({
  className,
  intro,
  markClassName,
  mediaAspect,
  mediaShare,
  scrollPerStep,
  stageClassName,
  steps,
  title = 'The Solution',
  headingClassName,
  paragraphClassName,
  titleClassName,
}: SolutionStoryProps) {
  const pinnedSteps: PinnedStoryStep[] = steps.map((step, index) => {
    const flow = step.media.kind === 'flow';
    const pair = step.media.kind === 'pair';

    const media = <StepMedia media={step.media} priority={index === 0} />;

    return {
      accordion: {
        content: (
          <>
            <StepParagraph
              className="mt-0 mb-4 text-[16px] leading-6"
              copy={step.copy}
              markClassName={markClassName}
              wide
            />
            {flow ? media : <MobileAccordionMedia>{media}</MobileAccordionMedia>}
          </>
        ),
        tag: `${String(index + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}`,
        title: step.title.replace(/:$/, ''),
      },
      id: step.id,
      layout: flow ? 'stack' : 'split',
      media,
      mediaClassName: pair ? 'min-[900px]:overflow-visible bg-transparent' : undefined,
      text: (
        <StepCopy
          badge={flow}
          index={index}
          markClassName={markClassName}
          paragraphClassName={paragraphClassName}
          step={step}
          titleClassName={titleClassName}
          total={steps.length}
        />
      ),
    };
  });

  return (
    <section
      className={cn('overflow-x-clip bg-site-bg-dark py-[130px] text-site-bg-light', className)}
    >
      <CaseContainer>
        <CaseSectionHeading className={cn('mb-14', headingClassName)} intro={intro} title={title} />
        <PinnedStory
          mediaAspect={mediaAspect}
          mediaShare={mediaShare}
          scrollPerStep={scrollPerStep}
          stageClassName={stageClassName}
          steps={pinnedSteps}
        />
      </CaseContainer>
    </section>
  );
}
