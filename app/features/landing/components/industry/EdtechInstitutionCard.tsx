import { EDTECH_CARDS } from '../../industry-content';
import { GlassCard } from './GlassCard';

export function EdtechInstitutionCard() {
  const { description, title } = EDTECH_CARDS.institution;

  return (
    <GlassCard className="min-[1200px]:h-[447px]" innerClassName="bg-site-frame-fill">
      <img
        alt=""
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-[220px] w-full md:max-[1199px]:h-[300px] object-cover object-bottom md:max-[1199px]:object-[50%_72%] [mask-image:linear-gradient(to_bottom,transparent,black_28%)] min-[1200px]:top-[-85px] min-[1200px]:bottom-auto min-[1200px]:h-[628px] min-[1200px]:[mask-image:none]"
        height={1536}
        loading="lazy"
        src="/images/landing/edu-laptop.webp"
        width={1024}
      />
      <div className="relative flex max-w-[332px] flex-col gap-2 px-6 pt-8 pb-[220px] md:max-[1199px]:pt-10 md:max-[1199px]:pb-[300px] min-[1200px]:absolute min-[1200px]:top-7 min-[1200px]:left-9 min-[1200px]:p-0">
        <h3 className="font-site-heading text-site-heading-sm font-medium leading-7 tracking-[-0.25px] text-site-text-dark">
          {title}
        </h3>
        <p className="text-site-label text-site-text-muted-dark">{description}</p>
      </div>
    </GlassCard>
  );
}
