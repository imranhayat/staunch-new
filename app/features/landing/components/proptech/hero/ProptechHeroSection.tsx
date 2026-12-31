import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';

import { PROPTECH_HERO_COPY } from '../../../proptech-content';
import { HeroMap } from './HeroMap';
import { HeroNight } from './HeroNight';

const { description, primaryCta, secondaryCta, title } = PROPTECH_HERO_COPY;

/** The hero: the copy over a dark property map whose pins open the solutions we build. */
export function ProptechHeroSection() {
  return (
    <section
      aria-labelledby="proptech-hero-title"
      className="relative isolate flex flex-col overflow-hidden bg-neutral-2200 text-white lg:block lg:min-h-234"
      id="proptech-hero"
    >
      <div className="hero-map-copy w-full px-(--page-gutter) pt-(--hero-top)">
        <div className="hero-map-text flex flex-col gap-6">
          <h1 className="text-h1 font-medium" id="proptech-hero-title">
            <Entrance as="span" className="block">
              {title}
            </Entrance>
          </h1>
          <Entrance
            as="p"
            className="font-sans text-body-lg text-white-a85 md:text-heading-md"
            delayMs={200}
          >
            {description}
          </Entrance>
          <Entrance className="mt-2 flex flex-wrap items-stretch gap-3" delayMs={400}>
            <CtaButton compact href={primaryCta.href} size="lg" variant="site-primary">
              {primaryCta.label}
            </CtaButton>
            <CtaButton compact href={secondaryCta.href} size="lg" variant="site-glass">
              {secondaryCta.label}
            </CtaButton>
          </Entrance>
        </div>
      </div>
      <HeroMap />
      <HeroNight />
    </section>
  );
}
