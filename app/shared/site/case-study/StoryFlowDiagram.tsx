import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';

import { CaseImg } from './CaseImg';
import type { CaseImage } from './types';

export type FlowStep = {
  ctaHref: string;
  ctaLabel: string;
  image: CaseImage;
  text: string;
  title: string;
};

export type StoryFlowDiagramProps = {
  steps: readonly [FlowStep, FlowStep, FlowStep];
  className?: string;
};

const TEXT_SLOT = [
  '900:top-0 900:left-0',
  '900:top-[38%] 900:right-0',
  '900:bottom-0 900:left-0',
] as const;
const IMAGE_SLOT = [
  '900:top-0 900:right-0',
  '900:top-[34%] 900:left-0',
  '900:right-0 900:bottom-0',
] as const;

/** Three-step flow: copy and a picture at alternating corners, joined by a dashed curve on wide screens. */
export function StoryFlowDiagram({ className, steps }: StoryFlowDiagramProps) {
  return (
    <div className={cn('relative size-full', className)}>
      <svg
        aria-hidden
        className="absolute inset-0 hidden size-full 900:block"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 1000 560"
      >
        <path
          d="M240 150 C 330 250, 560 190, 560 330 S 660 470, 760 470"
          stroke="var(--color-neutral-850)"
          strokeDasharray="3 9"
          strokeLinecap="round"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ol className="m-0 flex list-none flex-col gap-10 p-0 900:contents">
        {steps.map((step, index) => (
          <li className="contents" key={step.title}>
            <div
              className={cn(
                'text-left 900:absolute 900:w-[min(46%,--spacing(105))]',
                TEXT_SLOT[index],
              )}
            >
              <div className="mb-1.5 text-body-base text-neutral-600">Step {index + 1}</div>
              <div className="mb-2.5 font-display text-heading-lg tracking-[-0.02em] text-primary-150 italic">
                {step.title}
              </div>
              <p className="m-0 mb-5 text-body-base leading-[1.6] text-neutral-400">{step.text}</p>
              <Link
                className="inline-block rounded-md bg-white px-5 py-3 text-body-base font-medium text-neutral-2200 transition-transform duration-300 hover:-translate-y-0.5"
                to={step.ctaHref}
              >
                {step.ctaLabel}
              </Link>
            </div>
            <CaseImg
              className={cn(
                'aspect-square w-full max-w-90 rounded-3xl object-cover 900:absolute 900:w-[min(--spacing(90),calc((clamp(--spacing(130),100vh---spacing(15),--spacing(245))---spacing(50))*0.33))]',
                IMAGE_SLOT[index],
              )}
              image={step.image}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}
