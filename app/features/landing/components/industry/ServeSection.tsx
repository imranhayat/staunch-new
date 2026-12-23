import { Appear, PanelAccordion } from '@/shared/motion/reveal';

import type { ServePanel } from '../../industry-types';

interface ServeSectionProps {
  description: string;
  /** Section id; the heading id is `<id>-title`. */
  id: string;
  /** Type of the closed strips' vertical labels. */
  labelClassName?: string;
  panels: readonly ServePanel[];
  /** Width of a closed strip (a `basis-*` class). */
  stripClassName?: string;
  title: string;
}

/** "Who We Serve": a heading over photo panels that open on click, the first one open on load. */
export function ServeSection({
  description,
  id,
  labelClassName,
  panels,
  stripClassName,
  title,
}: ServeSectionProps) {
  const titleId = `${id}-title`;
  const accordionPanels = panels.map((panel) => ({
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

  return (
    <section
      aria-labelledby={titleId}
      className="bg-black px-4 py-16 text-fg-inverse md:px-6 md:py-25"
      id={id}
    >
      <div className="mx-auto flex max-w-338 flex-col gap-10 md:gap-14">
        <div className="mx-auto flex max-w-180 flex-col items-center gap-4 text-center">
          <Appear
            as="h2"
            className="font-display text-display-sm font-medium md:text-display-lg"
            id={titleId}
            preset="lift"
            trigger="in-view"
          >
            {title}
          </Appear>
          <Appear
            as="p"
            className="font-sans text-body-lg text-white-a70 md:text-heading-md"
            delay={0.08}
            preset="lift"
            trigger="in-view"
          >
            {description}
          </Appear>
        </div>
        <PanelAccordion
          buttonLabel={(panel) => `Show ${panel.label}`}
          labelClassName={labelClassName}
          panels={accordionPanels}
          scrollLength={0}
          slow
          stripClassName={stripClassName}
          shadeClassName="from-neutral-2200/90 via-transparent to-transparent"
          textClassName="font-sans text-heading-md leading-7 text-white"
        />
      </div>
    </section>
  );
}
