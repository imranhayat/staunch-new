import { useDragMarquee } from '@/shared/motion/loop';

import { TEAM_COPY, TEAM_SLOTS } from '../../closing-content';
import { TeamPhotoLayer } from './TeamPhotoLayer';

const MARQUEE_SPEED = 40;
const START_OFFSET = 765;

function TeamSet({ decorative }: { decorative: boolean }) {
  return (
    <div
      aria-hidden={decorative || undefined}
      className="flex shrink-0 gap-[calc(--spacing(8)*var(--s))] pr-[calc(--spacing(8)*var(--s))]"
      inert={decorative || undefined}
    >
      {TEAM_SLOTS.map((slot) => (
        <div
          className="flex shrink-0 flex-col justify-center gap-[calc(--spacing(8)*var(--s))]"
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
      className="overflow-hidden bg-white pt-16 dark:bg-neutral-2200 lg:pt-30"
      id="team"
    >
      <h2
        className="mx-auto max-w-page px-6 font-display text-display-sm font-medium text-neutral-2200 dark:text-white 1248:px-0 md:text-display-lg md:tracking-normal"
        id="team-title"
      >
        {TEAM_COPY.lines.map((line) => (
          <span className="block" key={line.map((part) => part.text).join('')}>
            {line.map((part) =>
              'accent' in part ? (
                <span className="text-primary" key={part.text}>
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
        className="mt-12 cursor-grab touch-pan-y overflow-hidden [--s:0.5] select-none active:cursor-grabbing lg:mt-28 lg:[--s:1]"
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
