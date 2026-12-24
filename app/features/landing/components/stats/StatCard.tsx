import { cn } from '@/shared/lib/utils';
import { Appear, CountUp } from '@/shared/motion/reveal';

import type { Stat } from '../../stats-content';

/** The figures count up again this often while the section is on screen. */
const STAT_REPLAY_SECONDS = 7;

interface StatCardProps {
  /** A copy for the phone marquee: no entrance, no accessible name (the grid holds the readable copy). */
  decorative?: boolean;
  index: number;
  stat: Stat;
  total: number;
}

/** One figure with its label and a dash row showing its position among the cards. */
export function StatCard({ decorative = false, index, stat, total }: StatCardProps) {
  // The marquee copy skips the backdrop blur: at the clipped edge it blends in the lighter page behind and shows as a white fade.
  const className = cn(
    'flex w-64 shrink-0 flex-col rounded-2xl border border-white-a10 bg-white-a05 p-6 shadow-soft lg:w-auto lg:shrink',
    !decorative && 'backdrop-blur-md',
  );
  const content = (
    <>
      <p className="min-h-12 text-body-lg text-neutral-300">{stat.label}</p>
      <p className="mt-2 font-label text-42 leading-16 font-medium tracking-tighter text-white 1200:text-display-lg">
        {decorative ? null : (
          <span className="sr-only">{`${stat.prefix ?? ''}${stat.value}${stat.suffix ?? ''}+`}</span>
        )}
        <span aria-hidden>
          <CountUp
            delay={index * 0.1}
            prefix={stat.prefix}
            repeatEvery={STAT_REPLAY_SECONDS}
            suffix={stat.suffix}
            to={stat.value}
          />
          <span className="text-primary-light">+</span>
        </span>
      </p>
      <div aria-hidden className="mt-5 flex justify-center gap-1">
        {Array.from({ length: total }, (_, dash) => (
          <span
            className={cn(
              'h-1 w-icon-sm rounded-xs',
              dash === index ? 'bg-primary-light' : 'bg-white-a20',
            )}
            key={dash}
          />
        ))}
      </div>
    </>
  );

  if (decorative) return <li className={className}>{content}</li>;

  return (
    <Appear as="li" className={className} delay={index * 0.1} preset="lift" trigger="in-view">
      {content}
    </Appear>
  );
}
