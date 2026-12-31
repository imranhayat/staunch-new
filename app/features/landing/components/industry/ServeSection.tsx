import { cn } from '@/shared/lib/utils';
import { PanelAccordion } from '@/shared/motion/reveal';

import type { ServePanel } from '../../industry-types';
import { SectionIntro } from './SectionIntro';

interface ServeSectionProps {
  description: string;
  /** Section id; the heading id is `<id>-title`. */
  id: string;
  /** Type of the closed strips' vertical labels. */
  labelClassName?: string;
  panels: readonly ServePanel[];
  /** Closed strips stay sharp and are only dimmed, so their labels read. */
  sharpClosed?: boolean;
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
  sharpClosed,
  stripClassName,
  title,
}: ServeSectionProps) {
  const titleId = `${id}-title`;
  const accordionPanels = panels.map((panel) => ({
    id: panel.id,
    image: (
      <img
        alt={panel.alt}
        className={cn('size-full object-cover', panel.photoClassName)}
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
      className="bg-black px-(--page-gutter) py-(--section-gap) text-white"
      id={id}
    >
      <div className="mx-auto flex w-full max-w-content flex-col gap-10 md:gap-14">
        <div className="mx-auto flex max-w-180 flex-col items-center gap-4 text-center">
          <SectionIntro
            description={description}
            descriptionClassName="font-sans text-body-lg text-white-a70 md:text-heading-md"
            title={title}
            titleClassName="text-h2 font-medium"
            titleId={titleId}
          />
        </div>
        <PanelAccordion
          buttonLabel={(panel) => `Show ${panel.label}`}
          labelClassName={labelClassName}
          panels={accordionPanels}
          scrollLength={0}
          sharpClosed={sharpClosed}
          slow
          stripClassName={stripClassName}
          shadeClassName="from-neutral-2200/90 via-transparent to-transparent"
          textClassName="font-sans text-heading-md leading-7 text-white"
        />
      </div>
    </section>
  );
}
