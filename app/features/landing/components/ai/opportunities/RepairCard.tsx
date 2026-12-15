import { useRef } from 'react';

import { OPPORTUNITY_DESCRIPTIONS, OPPORTUNITY_TITLES } from '../../../ai-opportunities-content';
import { OpportunityCard } from './OpportunityCard';
import { RepairProgress } from './RepairProgress';
import { RepairSheet } from './RepairSheet';
import { ScaledStage } from './ScaledStage';
import { useReplayCycle } from './use-replay-cycle';

function RepairBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const { play, reduced } = useReplayCycle(ref);

  return (
    <div aria-hidden className="absolute inset-0 bg-neutral-200" ref={ref}>
      <ScaledStage className="absolute inset-0" height={447} width={646}>
        <div className="relative size-full">
          <RepairSheet play={play} reduced={reduced} />
          <RepairProgress play={play} reduced={reduced} />
        </div>
      </ScaledStage>
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 to-black/10" />
    </div>
  );
}

export function RepairCard({ delay }: { delay?: number }) {
  return (
    <OpportunityCard
      backdrop={<RepairBackdrop />}
      delay={delay}
      description={OPPORTUNITY_DESCRIPTIONS.repair}
      shape="half"
      title={OPPORTUNITY_TITLES.repair}
    />
  );
}
