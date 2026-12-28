import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';

import { PROPTECH_HERO_COPY } from '../../../proptech-content';

const { art, description, primaryCta, secondaryCta, title } = PROPTECH_HERO_COPY;

export function ProptechHeroSection() {
  return (
    <section
      aria-labelledby="proptech-hero-title"
      className="relative isolate flex min-h-200 items-start overflow-hidden bg-neutral-2200 text-white md:min-h-234"
      id="proptech-hero"
    >
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 -z-20 size-full object-cover object-[75%_50%] md:object-center"
        decoding="async"
        fetchPriority="high"
        height={art.height}
        src={art.src}
        width={art.width}
      />
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-neutral-2200/80 to-transparent md:hidden"
      />
      <div className="w-full px-(--page-gutter) pt-(--hero-top) pb-(--section-gap)">
        <div className="flex max-w-240 flex-col gap-6">
          <h1 className="text-h1 font-medium" id="proptech-hero-title">
            <Entrance as="span" className="block">
              {title}
            </Entrance>
          </h1>
          <Entrance
            as="p"
            className="max-w-192 font-sans text-body-lg text-white-a85 md:text-heading-md"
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
    </section>
  );
}
