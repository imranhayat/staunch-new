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
      className="flex flex-col rounded-site-card border border-site-glass-stroke bg-site-glass-4 p-6 shadow-site-tile backdrop-blur-site-sm"
      delay={index * 0.1}
      preset="lift"
      trigger="in-view"
    >
      <p className="min-h-12 text-site-body text-site-text-light">{stat.label}</p>
      <p
        aria-label={`${stat.prefix ?? ''}${stat.value}${stat.suffix ?? ''}+`}
        className="mt-2 font-site-mono text-[44px] leading-[64px] font-medium tracking-[-1.5px] text-fg-inverse min-[1200px]:text-[56px]"
      >
        <span aria-hidden>
          <CountUp
            delay={index * 0.1}
            prefix={stat.prefix}
            repeatEvery={STAT_REPLAY_SECONDS}
            suffix={stat.suffix}
            to={stat.value}
          />
          <span className="text-site-brand-lighter">+</span>
        </span>
      </p>
      <div aria-hidden className="mt-5 flex justify-center gap-1">
        {Array.from({ length: total }, (_, dash) => (
          <span
            className={cn(
              'h-[3px] w-[14px] rounded-xs',
              dash === index ? 'bg-site-brand-lighter' : 'bg-site-glass-20',
            )}
            key={dash}
          />
        ))}
      </div>
    </Appear>
  );
}
