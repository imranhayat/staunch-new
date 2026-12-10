import { PROPTECH_CARDS } from '../../industry-content';
import { GlassCard } from './GlassCard';

export function ProptechKeysCard() {
  return (
    <GlassCard className="h-[380px]" innerClassName="bg-site-card-inner-dark">
      <img
        alt=""
        aria-hidden
        className="absolute top-0 left-1/2 -z-10 h-[370px] w-[724px] max-w-none -translate-x-1/2"
        height={897}
        loading="lazy"
        src="/images/landing/prop-keys.webp"
        width={1752}
      />
      <h3 className="absolute bottom-12 left-12 w-[306px] max-w-[calc(100%-96px)] font-site-heading text-site-heading-lg font-medium text-fg-inverse">
        {PROPTECH_CARDS.keys}
      </h3>
    </GlassCard>
  );
}
