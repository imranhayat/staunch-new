import { StatsPanel } from '@/shared/site/case-study';

import { MOBILE_CTA, MOBILE_STATS } from '../../../mobile-content';
import { CtaCard } from '../../cta/CtaCard';
import { BookCallKeycap } from '../../webapp/cta/BookCallKeycap';

const TITLE_ID = 'mobile-cta-title';

/** Three key numbers beside the call-to-action card, which carries the pressable "Book a Call" key over drifting candle bars. */
export function MobileResults() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-white pb-(--section-gap) dark:bg-neutral-2200"
      id="mobile-results"
    >
      <StatsPanel
        aboutHref={MOBILE_CTA.action.href}
        actionLabel={MOBILE_CTA.action.label}
        accentClassName="text-primary"
        aside={
          <CtaCard
            bars
            className="h-full max-w-none max-1440:pb-43 max-sm:pb-37 sm:max-900:pt-8 sm:max-900:pb-35 [&_h2]:max-w-[10.5em] [&_h2]:text-balance"
            headingClassName="lg:h-auto"
            title={MOBILE_CTA.title}
            titleId={TITLE_ID}
          >
            <BookCallKeycap
              className="absolute right-4 bottom-2 w-62.5 max-sm:w-55"
              href={MOBILE_CTA.action.href}
              label={MOBILE_CTA.action.label}
            />
          </CtaCard>
        }
        dense
        stats={MOBILE_STATS}
      />
    </section>
  );
}
