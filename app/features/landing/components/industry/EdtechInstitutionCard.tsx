import { EDTECH_CARDS } from '../../industry-content';
import { CardScrim, GlassCard } from './GlassCard';

export function EdtechInstitutionCard() {
  const { description, title } = EDTECH_CARDS.institution;

  return (
    <GlassCard className="1248:h-112" innerClassName="bg-neutral-250 dark:bg-neutral-1850">
      <img
        alt=""
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-55 w-full md:max-1248:h-75 object-cover object-bottom md:max-1248:object-[50%_72%] [mask-image:linear-gradient(to_bottom,transparent,black_28%)] 1248:-top-21 1248:bottom-auto 1248:h-157 1248:[mask-image:none]"
        height={1536}
        loading="lazy"
        src="/images/landing/edu-laptop.webp"
        width={1024}
      />
      <CardScrim className="1248:bg-linear-to-br 1248:from-neutral-1850/95 1248:via-neutral-1850/60 1248:to-transparent 1248:to-70%" />
      <div className="relative flex max-w-83 flex-col gap-2 px-6 pt-8 pb-55 md:max-1248:pt-10 md:max-1248:pb-75 1248:absolute 1248:top-7 1248:left-9 1248:p-0">
        <h3 className="text-h4 font-medium tracking-tight text-neutral-2200 dark:text-white">
          {title}
        </h3>
        <p className="text-body-lg text-neutral-850 dark:text-neutral-300">{description}</p>
      </div>
    </GlassCard>
  );
}
