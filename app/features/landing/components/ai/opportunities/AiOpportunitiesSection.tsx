import { Appear } from '@/shared/motion/reveal';

import { OPPORTUNITIES_COPY } from '../../../ai-opportunities-content';
import { BuyBoxCard } from './BuyBoxCard';
import { MedicationCard } from './MedicationCard';
import { ProviderCard } from './ProviderCard';
import { RepairCard } from './RepairCard';
import { SoapCard } from './SoapCard';
import { SupplyChainCard } from './SupplyChainCard';

const TITLE_ID = `${OPPORTUNITIES_COPY.id}-title`;

export function AiOpportunitiesSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-black px-4 py-16 text-fg-inverse sm:max-1440:px-8 md:py-25 1440:px-16"
      id={OPPORTUNITIES_COPY.id}
    >
      <div className="mx-auto flex max-w-328 flex-col items-center gap-10 md:gap-16">
        <Appear
          className="flex max-w-225 flex-col items-center gap-5 text-center"
          preset="lift"
          trigger="in-view"
        >
          <h2
            className="font-display text-heading-xl font-medium sm:text-display-md md:text-display-lg"
            id={TITLE_ID}
          >
            {OPPORTUNITIES_COPY.title}
          </h2>
          <p className="max-w-170 text-heading-sm font-medium text-fg-inverse/60">
            {OPPORTUNITIES_COPY.description}
          </p>
        </Appear>
        <div className="grid w-full grid-cols-1 gap-5 1100:grid-cols-[540fr_752fr]">
          <SoapCard delay={0} />
          <ProviderCard delay={0.1} />
          <MedicationCard delay={0.2} />
          <div className="grid grid-cols-1 gap-5 1100:col-span-2 1100:grid-cols-2">
            <RepairCard delay={0.1} />
            <BuyBoxCard delay={0.2} />
          </div>
          <SupplyChainCard delay={0.1} />
        </div>
      </div>
    </section>
  );
}
