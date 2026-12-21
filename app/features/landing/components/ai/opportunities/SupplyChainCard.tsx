import { OPPORTUNITY_DESCRIPTIONS, OPPORTUNITY_TITLES } from '../../../ai-opportunities-content';
import { OpportunityCard } from './OpportunityCard';
import { OrderFlow } from './OrderFlow';

export function SupplyChainCard({ delay }: { delay?: number }) {
  return (
    <OpportunityCard
      delay={delay}
      description={OPPORTUNITY_DESCRIPTIONS.supplyChain}
      shape="full"
      title={OPPORTUNITY_TITLES.supplyChain}
      visual={<OrderFlow />}
    />
  );
}
