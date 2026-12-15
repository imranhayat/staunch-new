import { cn } from '@/shared/lib/utils';
import { Appear, CountUp } from '@/shared/motion/reveal';

import type { Stat } from '../../stats-content';

/** The figures count up again this often while the section is on screen. */
const STAT_REPLAY_SECONDS = 7;

interface StatCardProps {
  index: number;
  stat: Stat;
  total: number;
}

/** One figure with its label and a dash row showing its position among the cards. */
export function StatCard({ index, stat, total }: StatCardProps) {
  return (
    <Appear
      as="li"
      className="flex flex-col rounded-2xl border border-white-a10 bg-white-a06 p-6 shadow-soft backdrop-blur-md"
      delay={index * 0.1}
      preset="lift"
      trigger="in-view"
    >
      <p className="min-h-12 text-body-lg text-neutral-300">{stat.label}</p>
      <p
        aria-label={`${stat.prefix ?? ''}${stat.value}${stat.suffix ?? ''}+`}
        className="mt-2 font-label text-42 leading-16 font-medium tracking-tighter text-fg-inverse 1200:text-display-lg"
      >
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
    </Appear>
  );
}
