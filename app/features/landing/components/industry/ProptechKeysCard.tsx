import { PROPTECH_CARDS } from '../../industry-content';
import { GlassCard } from './GlassCard';

export function ProptechKeysCard() {
  return (
    <GlassCard className="h-95" innerClassName="bg-neutral-1900">
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 size-full max-w-none object-cover lg:inset-auto lg:top-0 lg:left-1/2 lg:h-93 lg:w-181 lg:-translate-x-1/2"
        height={897}
        loading="lazy"
        src="/images/landing/prop-keys.webp"
        width={1752}
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent lg:hidden"
      />
      <h3 className="absolute bottom-8 left-6 w-77 max-w-[calc(100%---spacing(12))] text-h4 font-medium text-white md:bottom-12 md:left-12 md:max-w-[calc(100%---spacing(24))]">
        {PROPTECH_CARDS.keys}
      </h3>
    </GlassCard>
  );
}
