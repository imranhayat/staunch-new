import { Appear, PanelAccordion } from '@/shared/motion/reveal';

import { PROPTECH_SERVE_COPY, PROPTECH_SERVE_PANELS } from '../../../proptech-content';

const TITLE_ID = 'proptech-serve-title';

const panels = PROPTECH_SERVE_PANELS.map((panel) => ({
  id: panel.id,
  image: (
    <img
      alt={panel.alt}
      className="size-full object-cover"
      height={panel.photo.height}
      loading="lazy"
      src={panel.photo.src}
      width={panel.photo.width}
    />
  ),
  label: panel.label,
  text: panel.description,
  title: panel.title,
}));

export function ProptechServeSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-black px-4 pb-16 text-fg-inverse md:px-6 md:pb-25"
      id="proptech-serve"
    >
      <div className="mx-auto flex max-w-338 flex-col gap-10 md:gap-14">
        <div className="mx-auto flex max-w-180 flex-col items-center gap-4 text-center">
          <Appear
            as="h2"
            className="font-display text-display-sm font-medium md:text-display-lg"
            id={TITLE_ID}
            preset="lift"
            trigger="in-view"
          >
            {PROPTECH_SERVE_COPY.title}
          </Appear>
          <Appear
            as="p"
            className="font-sans text-body-lg text-white-a70 md:text-heading-md"
            delay={0.08}
            preset="lift"
            trigger="in-view"
          >
            {PROPTECH_SERVE_COPY.description}
          </Appear>
        </div>
        <PanelAccordion
          buttonLabel={(panel) => `Show ${panel.label}`}
          panels={panels}
          scrollLength={0}
          shadeClassName="from-neutral-2050/90 via-transparent to-transparent"
          textClassName="font-sans text-heading-md leading-7 text-white"
        />
      </div>
    </section>
  );
}
