import { CtaButton } from '@/shared/motion/button';
import { VideoLoop } from '@/shared/motion/media';
import { Appear } from '@/shared/motion/reveal';

import { HEALTHTECH_CAPABILITIES_COPY } from '../../../healthtech-content';

const { art, cta, eyebrow, title, video } = HEALTHTECH_CAPABILITIES_COPY;
const TITLE_ID = 'healthtech-capabilities-title';

export function HealthtechCapabilitiesSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="relative isolate flex min-h-175 flex-col items-center overflow-hidden bg-primary-soft px-6 pt-12 pb-100 text-center md:min-h-0 md:block md:px-0 md:pt-0 md:pb-0"
      data-nav-tone="on-light"
      id="healthtech-capabilities"
    >
      <div className="absolute inset-x-0 top-0 z-10 flex flex-col items-center px-6 pt-12 md:pt-10">
        <Appear
          as="p"
          className="rounded-full bg-primary-soft px-5 py-2.5 font-label md:py-2 text-body-base tracking-wider text-primary uppercase"
          preset="fade"
          trigger="in-view"
        >
          {eyebrow}
        </Appear>
        <Appear
          as="h2"
          className="mt-5 font-sans text-display-sm font-medium text-neutral-1150 md:mt-3.5 md:text-display-md md:tracking-normal"
          delay={0.08}
          id={TITLE_ID}
          preset="lift"
          trigger="in-view"
        >
          {title}
        </Appear>
        <Appear className="mt-7 md:mt-6" delay={0.16} preset="lift" trigger="in-view">
          <CtaButton
            className="text-body-lg [--_bg:var(--color-white)] [--_fg:var(--color-neutral-2200)] [--_h:var(--size-control-lg)] [--_px:--spacing(6)]"
            href={cta.href}
            size="md"
            variant="site-white"
          >
            {cta.label}
          </CtaButton>
        </Appear>
      </div>
      <div className="absolute inset-x-0 top-65 bottom-0 md:relative md:inset-auto md:mt-[max(--spacing(5),calc(--spacing(71)-18.4vw))] md:aspect-1920/1028">
        <VideoLoop
          className="-z-10 mask-t-from-95% object-center"
          poster={art.src}
          preload="none"
          src={video}
        />
      </div>
    </section>
  );
}
