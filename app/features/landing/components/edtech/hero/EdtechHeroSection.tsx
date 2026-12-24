import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';

import { EDTECH_HERO_COPY } from '../../../edtech-content';

const { dashboard, description, glow, primaryCta, secondaryCta, title } = EDTECH_HERO_COPY;

/** Six thin guides behind the hero copy: their left edge (percent of the width) and strength. */
const GUIDES = [
  { left: 'left-[6.63%]', strength: 'opacity-20' },
  { left: 'left-[21.63%]', strength: 'opacity-20' },
  { left: 'left-[36.63%]', strength: 'opacity-20' },
  { left: 'left-[52.47%]', strength: 'opacity-20' },
  { left: 'left-[68.3%]', strength: 'opacity-20' },
  { left: 'left-[83.3%]', strength: 'opacity-10' },
] as const;

export function EdtechHeroSection() {
  return (
    <section
      aria-labelledby="edtech-hero-title"
      className="relative isolate flex flex-col items-center overflow-hidden bg-black text-white"
      id="edtech-hero"
    >
      <img
        alt=""
        aria-hidden
        className="absolute -top-[27%] -left-[1.6%] -z-10 h-[157%] w-[107.6%] max-w-none"
        decoding="async"
        fetchPriority="high"
        height={glow.height}
        src={glow.src}
        width={glow.width}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
        {GUIDES.map((guide) => (
          <span
            className={`absolute top-0 h-[91%] w-px bg-linear-to-b from-white to-transparent ${guide.left} ${guide.strength}`}
            key={guide.left}
          />
        ))}
        <span className="absolute top-[5%] left-[83.27%] h-[17.5%] w-px bg-linear-to-b from-info-100 via-info-100 to-transparent opacity-20" />
        <span className="absolute top-[30%] left-[21.58%] h-[8.8%] w-px bg-linear-to-b from-info-400 via-info-400 to-transparent opacity-25" />
      </div>
      <div className="mx-auto flex w-full max-w-240 flex-col items-center gap-4 px-6 pt-36 text-center md:pt-48">
        <h1
          className="font-display text-display font-medium sm:text-display-sm md:text-display-2xl md:leading-20"
          id="edtech-hero-title"
        >
          <Entrance as="span" className="block">
            {title}
          </Entrance>
        </h1>
        <Entrance
          as="p"
          className="max-w-180 font-sans text-body-lg text-white-a85 md:text-heading-md md:leading-7"
          delayMs={200}
        >
          {description}
        </Entrance>
        <Entrance className="mt-6 flex flex-wrap items-stretch justify-center gap-3" delayMs={400}>
          <CtaButton compact href={primaryCta.href} size="lg" variant="site-primary">
            {primaryCta.label}
          </CtaButton>
          <CtaButton compact href={secondaryCta.href} size="lg" variant="site-white">
            {secondaryCta.label}
          </CtaButton>
        </Entrance>
      </div>
      <div className="relative mt-12 flex w-full justify-center md:mt-9">
        <div className="relative aspect-1146/591 w-[calc(100%-(--spacing(8)))] max-w-286.5 overflow-hidden">
          <div className="absolute inset-x-0 top-0 aspect-107/76 rounded-30 border-15 border-black-a14">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-30">
              <img
                alt="EdTech learning dashboard with courses, progress and a performance graph"
                className="absolute -top-[0.4635%] -left-[0.4855%] h-[100.446%] w-[100.47%] max-w-none object-cover"
                decoding="async"
                height={dashboard.height}
                sizes="(max-width: 699px) 640px, 1146px"
                src={dashboard.src}
                srcSet={dashboard.srcSet}
                width={dashboard.width}
              />
            </div>
          </div>
        </div>
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[55%] backdrop-blur-22 mask-t-from-55% mask-t-to-100% 1200:h-81.5"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-b from-transparent to-black to-79.97% 1200:h-81.5"
        />
      </div>
    </section>
  );
}
