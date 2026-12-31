import { StatsPanel } from '@/shared/site/case-study';

import { WEB_APP_CTA, WEB_APP_STATS } from '../../../webapp-content';
import { CtaCard } from '../../cta/CtaCard';
import { BookCallKeycap } from './BookCallKeycap';

const TITLE_ID = 'web-app-cta-title';

/** Three key numbers beside the call-to-action card, which carries the pressable "Book a Call" key. */
export function WebAppResults() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-white pb-(--section-gap) dark:bg-neutral-2200"
      id="web-app-results"
    >
      <StatsPanel
        aboutHref={WEB_APP_CTA.action.href}
        actionLabel={WEB_APP_CTA.action.label}
        accentClassName="text-primary"
        dense
        aside={
          <CtaCard
            bars
            className="h-full max-w-none max-1440:pb-43 max-sm:pb-37 sm:max-900:pt-8 sm:max-900:pb-35 [&_h2]:max-w-[10.5em] [&_h2]:text-balance"
            headingClassName="lg:h-auto"
            title={WEB_APP_CTA.title}
            titleId={TITLE_ID}
          >
            <BookCallKeycap
              className="absolute right-4 bottom-2 w-62.5 max-sm:w-55"
              href={WEB_APP_CTA.action.href}
              label={WEB_APP_CTA.action.label}
            />
          </CtaCard>
        }
        stats={WEB_APP_STATS}
      />
    </section>
  );
}
