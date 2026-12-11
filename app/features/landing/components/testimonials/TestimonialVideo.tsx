import { SiteIcon, UI_ICONS } from '@/shared/site';

import type { VideoTestimonial } from '../../closing-types';

interface TestimonialVideoProps {
  item: VideoTestimonial;
  onPlay: () => void;
  /** Copies of the marquee that only exist for the seamless loop stay out of the tab order. */
  tabbable?: boolean;
}

/** Poster card; the play button opens the video in a lightbox. */
export function TestimonialVideo({ item, onPlay, tabbable = true }: TestimonialVideoProps) {
  return (
    <figure className="group relative h-[400px] overflow-hidden rounded-2xl bg-site-bg-dark text-fg-inverse transition-shadow duration-base ease-standard hover:shadow-site-card motion-reduce:transition-none">
      <img
        alt={`${item.name}, ${item.role}`}
        className="size-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
        draggable={false}
        height={400}
        loading="lazy"
        src={item.poster}
        width={320}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-b from-transparent to-site-bg-dark"
      />
      <button
        aria-haspopup="dialog"
        aria-label={`Play ${item.name}'s testimonial`}
        className="absolute top-1/2 left-1/2 flex size-[84px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-site-play-stroke bg-site-play text-fg-inverse backdrop-blur-site-md transition-transform duration-base ease-standard outline-none hover:scale-110 focus-visible:[box-shadow:var(--shadow-focus)] active:scale-95 motion-reduce:transition-none"
        onClick={onPlay}
        tabIndex={tabbable ? undefined : -1}
        type="button"
      >
        <SiteIcon className="ml-[3px]" icon={UI_ICONS.play} />
      </button>
      <figcaption className="absolute inset-x-6 bottom-6 flex flex-col gap-1">
        <p className="text-sm leading-5 font-medium tracking-[-0.25px] text-site-text-light">
          {item.name}
        </p>
        <p className="text-xs leading-4 tracking-[-0.25px] text-site-text-light">{item.role}</p>
      </figcaption>
    </figure>
  );
}
