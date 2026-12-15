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
  'min-[900px]:top-0 min-[900px]:left-0',
  'min-[900px]:top-[38%] min-[900px]:right-0',
  'min-[900px]:bottom-0 min-[900px]:left-0',
] as const;
const IMAGE_SLOT = [
  'min-[900px]:top-0 min-[900px]:right-0',
  'min-[900px]:top-[34%] min-[900px]:left-0',
  'min-[900px]:right-0 min-[900px]:bottom-0',
] as const;

/** Three-step flow: copy and a picture at alternating corners, joined by a dashed curve on wide screens. */
export function StoryFlowDiagram({ className, steps }: StoryFlowDiagramProps) {
  return (
    <div className={cn('relative size-full', className)}>
      <svg
        aria-hidden
        className="absolute inset-0 hidden size-full min-[900px]:block"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 1000 560"
      >
        <path
          d="M240 150 C 330 250, 560 190, 560 330 S 660 470, 760 470"
          stroke="var(--color-site-cs-flow-line)"
          strokeDasharray="3 9"
          strokeLinecap="round"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ol className="m-0 flex list-none flex-col gap-10 p-0 min-[900px]:contents">
        {steps.map((step, index) => (
          <li className="contents" key={step.title}>
            <div
              className={cn(
                'text-left min-[900px]:absolute min-[900px]:w-[min(46%,420px)]',
                TEXT_SLOT[index],
              )}
            >
              <div className="mb-1.5 text-[13px] text-site-cs-flow-label">Step {index + 1}</div>
              <div className="mb-2.5 font-site-heading text-[26px] tracking-[-0.02em] text-site-cs-lilac italic">
                {step.title}
              </div>
              <p className="m-0 mb-[18px] text-[14px] leading-[1.6] text-site-cs-text-soft">
                {step.text}
              </p>
              <a
                className="inline-block rounded-[10px] bg-site-bg-light px-[18px] py-3 text-[13px] font-medium text-site-text-dark transition-transform duration-300 hover:-translate-y-0.5"
                href={step.ctaHref}
              >
                {step.ctaLabel}
              </a>
            </div>
            <CaseImg
              className={cn(
                'aspect-square w-full max-w-[360px] rounded-[28px] object-cover min-[900px]:absolute min-[900px]:w-[min(360px,calc((clamp(520px,100vh-60px,980px)-200px)*0.33))]',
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
