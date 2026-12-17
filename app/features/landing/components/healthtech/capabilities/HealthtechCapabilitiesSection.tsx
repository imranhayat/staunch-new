import { CtaButton } from '@/shared/motion/button';
import { ScreenCycle } from '@/shared/motion/media';
import { Appear } from '@/shared/motion/reveal';
import { ScrollPillStage } from '@/shared/motion/scroll';

import { HEALTHTECH_CAPABILITIES_COPY } from '../../../healthtech-content';

const { background, cta, deviceAlt, eyebrow, frame, items, screens, title } =
  HEALTHTECH_CAPABILITIES_COPY;
const TITLE_ID = 'healthtech-capabilities-title';

const pills = items.map((label) => ({ id: label, label }));

export function HealthtechCapabilitiesSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-primary-soft"
      data-nav-tone="on-light"
      id="healthtech-capabilities"
    >
      <ScrollPillStage
        background={
          <img
            alt=""
            aria-hidden
            className="pointer-events-none absolute bottom-[-3%] left-1/2 w-[min(82vw,128svh)] max-w-none -translate-x-1/2 select-none max-700:w-[210vw]"
            decoding="async"
            height={background.height}
            loading="lazy"
            src={background.src}
            width={background.width}
          />
        }
        device={
          <ScreenCycle
            alt={deviceAlt}
            className="absolute bottom-[-2%] left-1/2 z-4 h-[min(68svh,calc(52vw/0.734))] -translate-x-1/2 max-700:h-auto max-700:w-[60vw]"
            frame={frame}
            screens={screens}
          />
        }
        heading={
          <>
            <Appear
              as="p"
              className="font-sans text-body-base font-medium text-primary"
              preset="fade"
              trigger="in-view"
            >
              {eyebrow}
            </Appear>
            <Appear
              as="h2"
              className="mt-3 font-sans text-display-sm font-medium tracking-tighter text-neutral-1150 md:text-display-md"
              delay={0.08}
              id={TITLE_ID}
              preset="lift"
              trigger="in-view"
            >
              {title}
            </Appear>
            <Appear className="mt-6" delay={0.16} preset="lift" trigger="in-view">
              <CtaButton
                className="text-body-lg [--_bg:var(--color-white)] [--_fg:var(--color-neutral-2200)] [--_h:var(--size-control-lg)] [--_px:--spacing(6)]"
                href={cta.href}
                size="md"
                variant="site-white"
              >
                {cta.label}
              </CtaButton>
            </Appear>
          </>
        }
        items={pills}
      />
    </section>
  );
}
