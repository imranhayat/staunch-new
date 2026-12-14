import {
  OPPORTUNITY_DESCRIPTIONS,
  OPPORTUNITY_TITLES,
  PROVIDER_MATCHING,
} from '../../../ai-opportunities-content';
import { OpportunityCard } from './OpportunityCard';

function PhotoBackdrop() {
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-site-ai-opp-photo-from to-site-ai-opp-photo-to"
      />
      <img
        alt={PROVIDER_MATCHING.imageAlt}
        className="absolute inset-x-0 top-0 h-full w-full max-w-none object-cover sm:top-[-15.2cqw] sm:h-[75.5cqw]"
        height={920}
        loading="lazy"
        src={PROVIDER_MATCHING.imageSrc}
        width={736}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-site-bg-dark/55 to-site-bg-dark/10"
      />
    </>
  );
}

export function ProviderCard({ delay }: { delay?: number }) {
  return (
    <OpportunityCard
      articleClassName="max-sm:aspect-[3/2]"
      backdrop={<PhotoBackdrop />}
      delay={delay}
      description={OPPORTUNITY_DESCRIPTIONS.provider}
      shape="banner"
      title={OPPORTUNITY_TITLES.provider}
    />
  );
}
