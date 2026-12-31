import { cn } from '@/shared/lib/utils';

import type { ProcessStage, ProcessTone } from '../../webapp-content';

const TONE_CLASS: Record<ProcessTone, string> = {
  lilac: 'bg-primary-300 text-neutral-2200',
  pale: 'bg-primary-soft text-neutral-2200',
  tint: 'bg-primary-100 text-neutral-2200',
  violet: 'bg-primary text-white',
};

interface ProcessCardProps {
  index: number;
  open: boolean;
  stage: ProcessStage;
}

/** One stage: its number and name always show; opening it draws the line art in and fades the text up. */
export function ProcessCard({ index, open, stage }: ProcessCardProps) {
  return (
    <li
      className={cn('web-process-card flex flex-col gap-3 rounded-2xl p-6', TONE_CLASS[stage.tone])}
      data-open={open}
    >
      <span className="font-mono text-body-sm font-medium">{`[${String(index + 1).padStart(2, '0')}]`}</span>
      <h3 className="text-h4 font-medium">{stage.title}</h3>
      <div className="web-process-open">
        <div>
          <svg
            aria-hidden
            className="web-process-art mt-4 mb-6 h-20 w-22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            viewBox="0 0 80 72"
          >
            {stage.art.map((path) => (
              <path
                d={path.d}
                key={path.d + (path.transform ?? '')}
                pathLength={1}
                transform={path.transform}
              />
            ))}
          </svg>
          <div className="border-t border-current pt-4">
            <p className="web-process-text text-body-base">{stage.description}</p>
          </div>
        </div>
      </div>
    </li>
  );
}
