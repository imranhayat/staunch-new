import { PROPTECH_CARDS } from '../../industry-content';
import { GlassCard } from './GlassCard';

export function ProptechShowingsCard() {
  const { description, title } = PROPTECH_CARDS.showings;

  return (
    <GlassCard className="lg:h-[348px]" innerClassName="bg-site-frame-fill-showings">
      <img
        alt=""
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-[220px] w-full md:h-[300px] object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent,black_20%)] lg:inset-x-auto lg:right-0 lg:h-auto lg:w-[90%] lg:object-contain min-[1200px]:inset-0 min-[1200px]:h-full min-[1200px]:w-full min-[1200px]:object-cover min-[1200px]:object-right min-[1200px]:[mask-image:none]"
        height={897}
        loading="lazy"
        src="/images/landing/prop-showings.webp"
        width={1752}
      />
      <div className="relative flex max-w-[312px] flex-col gap-3 lg:max-w-[236px] min-[1200px]:max-w-[312px] px-6 pt-8 pb-[220px] md:pb-[300px] lg:px-0 lg:pt-0 lg:pb-0 lg:absolute lg:top-[77px] lg:left-12">
        <h3 className="max-w-[254px] font-site-heading text-site-heading-md font-semibold text-site-text-dark">
          {title}
        </h3>
        <p className="text-site-label text-site-text-muted-dark">{description}</p>
      </div>
    </GlassCard>
  );
}
