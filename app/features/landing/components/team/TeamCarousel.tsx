import { useDragMarquee } from '@/shared/motion/loop';

import { TEAM_COPY, TEAM_SLOTS } from '../../closing-content';
import { TeamPhotoLayer } from './TeamPhotoLayer';

const MARQUEE_SPEED = 40;
const START_OFFSET = 765;

function TeamSet({ decorative }: { decorative: boolean }) {
  return (
    <div
      aria-hidden={decorative || undefined}
      className="flex shrink-0 gap-[calc(32px*var(--s))] pr-[calc(32px*var(--s))]"
      inert={decorative || undefined}
    >
      {TEAM_SLOTS.map((slot) => (
        <div
          className="flex shrink-0 flex-col justify-center gap-[calc(32px*var(--s))]"
          key={slot.photos[0]?.src}
          style={{ height: 'calc(639px * var(--s))', width: `calc(${slot.width}px * var(--s))` }}
        >
          {slot.photos.map((photo) => (
            <TeamPhotoLayer decorative={decorative} key={photo.src} photo={photo} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function TeamCarousel() {
  const { trackRef, viewportRef } = useDragMarquee({
    speed: MARQUEE_SPEED,
    startOffset: START_OFFSET,
  });

  return (
    <section
      aria-labelledby="team-title"
      className="overflow-hidden border-b border-site-rule bg-site-bg-light pt-16 lg:pt-[119px]"
      id="team"
    >
      <h2
        className="mx-auto max-w-[1200px] px-6 font-site-heading text-site-hero-sm font-medium text-site-text-dark min-[1248px]:px-0 md:text-site-display md:tracking-normal"
        id="team-title"
      >
        {TEAM_COPY.lines.map((line) => (
          <span className="block" key={line.map((part) => part.text).join('')}>
            {line.map((part) =>
              'accent' in part ? (
                <span className="text-site-brand" key={part.text}>
                  {part.text}
                </span>
              ) : (
                part.text
              ),
            )}
          </span>
        ))}
      </h2>
      <div
        aria-label="Team photos"
        aria-roledescription="carousel"
        className="mt-12 cursor-grab touch-pan-y overflow-hidden [--s:0.5] select-none active:cursor-grabbing lg:mt-[112px] lg:[--s:1]"
        ref={viewportRef}
        role="region"
      >
        <div className="flex w-max will-change-transform" ref={trackRef}>
          <TeamSet decorative={false} />
          <TeamSet decorative />
        </div>
      </div>
    </section>
  );
}
