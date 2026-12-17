import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';

import { EDTECH_HERO_COPY } from '../../../edtech-content';

const { dashboard, description, glow, primaryCta, secondaryCta, title } = EDTECH_HERO_COPY;

export function EdtechHeroSection() {
  return (
    <section
      aria-labelledby="edtech-hero-title"
      className="relative isolate flex flex-col items-center overflow-hidden bg-black text-fg-inverse"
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
      <div className="mx-auto flex w-full max-w-240 flex-col items-center gap-6 px-6 pt-36 text-center md:pt-48">
        <h1
          className="font-display text-display font-medium sm:text-display-sm md:text-display-2xl md:leading-[1.2]"
          id="edtech-hero-title"
        >
          <Entrance as="span" className="block">
            {title}
          </Entrance>
        </h1>
        <Entrance
          as="p"
          className="max-w-176 font-sans text-body-lg text-white-a85 md:text-heading-md"
          delayMs={200}
        >
          {description}
        </Entrance>
        <Entrance className="mt-2 flex flex-wrap items-stretch justify-center gap-3" delayMs={400}>
          <CtaButton href={primaryCta.href} size="lg" variant="site-primary">
            {primaryCta.label}
          </CtaButton>
          <CtaButton
            className="[--_bd:transparent] [--_bg:var(--color-white-a20)]"
            href={secondaryCta.href}
            size="lg"
            variant="site-glass"
          >
            {secondaryCta.label}
          </CtaButton>
        </Entrance>
      </div>
      <div className="relative mt-12 aspect-1146/591 w-[calc(100%-(--spacing(8)))] max-w-286 overflow-hidden rounded-4xl mask-b-from-35% mask-b-to-100% md:mt-9">
        <img
          alt="EdTech learning dashboard with courses, progress and a performance graph"
          className="block w-full"
          decoding="async"
          height={dashboard.height}
          src={dashboard.src}
          width={dashboard.width}
        />
      </div>
    </section>
  );
}
