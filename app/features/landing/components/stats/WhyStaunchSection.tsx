import { Marquee } from '@/shared/motion/loop';
import { BRAND_LOGOS } from '@/shared/site';

import { STATS, STATS_COPY } from '../../stats-content';
import { StatCard } from './StatCard';

export function WhyStaunchSection() {
  return (
    <section
      aria-labelledby="why-staunch-title"
      className="relative isolate overflow-hidden bg-neutral-2200 px-6 py-16 text-white md:py-25 1344:px-0"
      id="why-staunch"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_90%_at_0%_0%,color-mix(in_srgb,var(--color-primary)_32%,transparent),transparent)]"
      />
      <div className="mx-auto w-full max-w-324">
        <img
          alt=""
          decoding="async"
          height={30}
          loading="lazy"
          src={BRAND_LOGOS.staunchWhite.src}
          width={126}
        />
        <h2
          className="mt-6 font-display text-display-sm font-medium md:text-display-lg"
          id="why-staunch-title"
        >
          {STATS_COPY.lead} <span className="text-primary-light">{STATS_COPY.accent}</span>
        </h2>
        <Marquee
          className="-mx-6 mt-10 w-auto max-w-none sm:hidden"
          durationSeconds={28}
          fade={false}
          gapPx={16}
          pauseOnHover
          pausable={false}
        >
          {STATS.map((stat, index) => (
            <StatCard decorative index={index} key={stat.label} stat={stat} total={STATS.length} />
          ))}
        </Marquee>
        <ul className="mt-10 grid-cols-2 gap-6 max-sm:sr-only sm:grid lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <StatCard index={index} key={stat.label} stat={stat} total={STATS.length} />
          ))}
        </ul>
      </div>
    </section>
  );
}
