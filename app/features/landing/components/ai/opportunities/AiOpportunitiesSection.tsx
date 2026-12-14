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
      className="bg-site-bg-dark px-4 py-16 text-fg-inverse sm:max-[1439px]:px-8 md:py-[100px] min-[1440px]:px-16"
      id={OPPORTUNITIES_COPY.id}
    >
      <div className="mx-auto flex max-w-[1312px] flex-col items-center gap-10 md:gap-16">
        <Appear
          className="flex max-w-[900px] flex-col items-center gap-5 text-center"
          preset="lift"
          trigger="in-view"
        >
          <h2
            className="font-site-heading text-site-heading-lg font-medium sm:text-site-display-sm md:text-site-display"
            id={TITLE_ID}
          >
            {OPPORTUNITIES_COPY.title}
          </h2>
          <p className="max-w-[680px] text-site-body-lg font-medium text-fg-inverse/60">
            {OPPORTUNITIES_COPY.description}
          </p>
        </Appear>
        <div className="grid w-full grid-cols-1 gap-5 min-[1100px]:grid-cols-[540fr_752fr]">
          <SoapCard delay={0} />
          <ProviderCard delay={0.1} />
          <MedicationCard delay={0.2} />
          <div className="grid grid-cols-1 gap-5 min-[1100px]:col-span-2 min-[1100px]:grid-cols-2">
            <RepairCard delay={0.1} />
            <BuyBoxCard delay={0.2} />
          </div>
          <SupplyChainCard delay={0.1} />
        </div>
      </div>
    </section>
  );
}
