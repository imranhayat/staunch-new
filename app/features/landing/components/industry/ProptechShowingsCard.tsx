import { PROPTECH_CARDS } from '../../industry-content';
import { GlassCard } from './GlassCard';

export function ProptechShowingsCard() {
  const { description, title } = PROPTECH_CARDS.showings;

  return (
    <GlassCard className="lg:h-87" innerClassName="bg-neutral-150">
      <img
        alt=""
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-55 w-full md:h-75 object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent,black_20%)] lg:inset-x-auto lg:right-0 lg:h-auto lg:w-[90%] lg:object-contain 1200:inset-0 1200:h-full 1200:w-full 1200:object-cover 1200:object-right 1200:[mask-image:none]"
        height={897}
        loading="lazy"
        src="/images/landing/prop-showings.webp"
        width={1752}
      />
      <div className="relative flex max-w-78 flex-col gap-3 lg:max-w-59 1200:max-w-78 px-6 pt-8 pb-55 md:pb-75 lg:px-0 lg:pt-0 lg:pb-0 lg:absolute lg:top-19 lg:left-12">
        <h3 className="max-w-64 font-display text-heading-lg font-semibold text-neutral-2200">
          {title}
        </h3>
        <p className="text-body-lg text-neutral-850">{description}</p>
      </div>
    </GlassCard>
  );
}
