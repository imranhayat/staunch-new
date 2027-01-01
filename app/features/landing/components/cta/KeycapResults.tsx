import type { CaseStat } from '@/shared/site/case-study';
import { StatsPanel } from '@/shared/site/case-study';

import { BookCallKeycap } from '../webapp/cta/BookCallKeycap';
import { CtaCard } from './CtaCard';

interface KeycapResultsProps {
  cta: { action: { href: string; label: string }; title: string };
  /** The section's id. */
  id: string;
  stats: readonly CaseStat[];
  /** The call-to-action heading's id, for the section's `aria-labelledby`. */
  titleId: string;
}

/** Three key numbers beside the call-to-action card, which carries the pressable "Book a Call" key over drifting candle bars. */
export function KeycapResults({ cta, id, stats, titleId }: KeycapResultsProps) {
  return (
    <section
      aria-labelledby={titleId}
      className="bg-white pb-(--section-gap) dark:bg-neutral-2200"
      id={id}
    >
      <StatsPanel
        aboutHref={cta.action.href}
        actionLabel={cta.action.label}
        accentClassName="text-primary"
        aside={
          <CtaCard
            bars
            className="h-full max-w-none max-1440:pb-43 max-sm:pb-37 sm:max-900:pt-8 sm:max-900:pb-35 [&_h2]:max-w-[10.5em] [&_h2]:text-balance"
            headingClassName="lg:h-auto"
            title={cta.title}
            titleId={titleId}
          >
            <BookCallKeycap
              className="absolute right-4 bottom-2 w-62.5 max-sm:w-55"
              href={cta.action.href}
              label={cta.action.label}
            />
          </CtaCard>
        }
        dense
        stats={stats}
      />
    </section>
  );
}
