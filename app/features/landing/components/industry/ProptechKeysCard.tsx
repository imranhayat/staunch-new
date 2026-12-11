import { PROPTECH_CARDS } from '../../industry-content';
import { GlassCard } from './GlassCard';

export function ProptechKeysCard() {
  return (
    <GlassCard className="h-[380px]" innerClassName="bg-site-card-inner-dark">
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 size-full max-w-none object-cover lg:inset-auto lg:top-0 lg:left-1/2 lg:h-[370px] lg:w-[724px] lg:-translate-x-1/2"
        height={897}
        loading="lazy"
        src="/images/landing/prop-keys.webp"
        width={1752}
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-site-bg-dark/70 to-transparent lg:hidden"
      />
      <h3 className="absolute bottom-12 left-12 w-[306px] max-w-[calc(100%-96px)] font-site-heading text-site-heading-lg font-medium text-fg-inverse">
        {PROPTECH_CARDS.keys}
      </h3>
    </GlassCard>
  );
}
