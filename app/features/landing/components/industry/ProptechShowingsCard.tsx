import { PROPTECH_CARDS } from '../../industry-content';
import { GlassCard } from './GlassCard';

export function ProptechShowingsCard() {
  const { description, title } = PROPTECH_CARDS.showings;

  return (
    <GlassCard
      className="min-h-[520px] lg:h-[348px] lg:min-h-0"
      innerClassName="bg-site-frame-fill-showings"
    >
      <img
        alt=""
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-[300px] w-full object-cover object-bottom lg:inset-0 lg:h-full lg:object-right"
        height={897}
        loading="lazy"
        src="/images/landing/prop-showings.webp"
        width={1752}
      />
      <div className="relative flex max-w-[312px] flex-col gap-3 px-6 pt-8 lg:px-0 lg:pt-0 lg:absolute lg:top-[77px] lg:left-12">
        <h3 className="max-w-[254px] font-site-heading text-site-heading-md font-semibold text-site-text-dark">
          {title}
        </h3>
        <p className="text-site-label text-site-text-muted-dark">{description}</p>
      </div>
    </GlassCard>
  );
}
