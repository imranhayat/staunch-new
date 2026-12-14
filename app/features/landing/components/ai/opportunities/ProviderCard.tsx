import {
  OPPORTUNITY_DESCRIPTIONS,
  OPPORTUNITY_TITLES,
  PROVIDER_MATCHING,
} from '../../../ai-opportunities-content';
import { OpportunityCard } from './OpportunityCard';

/** Photo box in container widths: the phone bleeds out past the left edge and the bottom. */
const PHOTO_BOX = { height: '132.8cqw', left: '-6.13cqw', top: '0', width: '106.1cqw' } as const;

function PhotoBackdrop() {
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-site-ai-opp-photo-from to-site-ai-opp-photo-to"
      />
      <img
        alt={PROVIDER_MATCHING.imageAlt}
        className="absolute max-w-none"
        height={920}
        loading="lazy"
        src={PROVIDER_MATCHING.imageSrc}
        style={PHOTO_BOX}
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
      backdrop={<PhotoBackdrop />}
      delay={delay}
      description={OPPORTUNITY_DESCRIPTIONS.provider}
      shape="tall"
      title={OPPORTUNITY_TITLES.provider}
    />
  );
}
