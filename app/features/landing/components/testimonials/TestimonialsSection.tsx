import { useState } from 'react';

import { useDragMarquee } from '@/shared/motion/loop';
import { Lightbox } from '@/shared/motion/reveal';

import { TESTIMONIALS, TESTIMONIALS_COPY } from '../../closing-content';
import type { VideoTestimonial } from '../../closing-types';
import { TestimonialArrow } from './TestimonialArrow';
import { TestimonialCard } from './TestimonialCard';
import { vimeoEmbedUrl } from './vimeo';

/** Card width plus its right gap; one arrow press moves the track by this much. */
const CARD_STEP_PX = 344;
const COPIES = [0, 1, 2, 3];

/** Start with the first card lined up under the heading (same inset as the heading's padding). */
const alignWithHeading = () => -Math.max(24, (window.innerWidth - 1128) / 2);

function TestimonialSet({
  copy,
  onPlay,
}: {
  copy?: boolean;
  onPlay: (item: VideoTestimonial) => void;
}) {
  return (
    // Later sets only exist to make the loop seamless: hidden from assistive tech and out of the
    // tab order, but still clickable when they scroll into view.
    <ul aria-hidden={copy || undefined} className="flex shrink-0">
      {TESTIMONIALS.map((item) => (
        <li className="w-82 shrink-0 pr-6 sm:w-86" key={item.name}>
          <TestimonialCard item={item} onPlay={onPlay} tabbable={!copy} />
        </li>
      ))}
    </ul>
  );
}

export function TestimonialsSection() {
  const { nudge, trackRef, viewportRef } = useDragMarquee({
    speed: 32,
    startOffset: alignWithHeading,
  });
  const [video, setVideo] = useState<VideoTestimonial | null>(null);

  return (
    <section
      aria-labelledby="testimonials-title"
      className="overflow-x-clip bg-white pt-15 pb-20 text-neutral-1400 dark:bg-neutral-2200 dark:text-white"
      id="testimonials"
    >
      <div className="flex items-end justify-between gap-3 md:items-start ps-[max(--spacing(6),calc((100%---spacing(282))/2))] pe-6 1440:pe-39">
        <div>
          <p className="font-display text-body-base leading-4 tracking-wider uppercase">
            {TESTIMONIALS_COPY.label}
          </p>
          <h2
            className="pt-2 font-display text-heading-lg font-medium sm:text-display-sm md:text-display-lg md:tracking-normal"
            id="testimonials-title"
          >
            {TESTIMONIALS_COPY.titleLead} <br />
            <span className="text-primary">{TESTIMONIALS_COPY.titleAccent}</span>{' '}
            {TESTIMONIALS_COPY.titleTail}
          </h2>
        </div>
        <div className="flex shrink-0 gap-2">
          <TestimonialArrow direction="previous" onClick={() => nudge(-CARD_STEP_PX)} />
          <TestimonialArrow direction="next" onClick={() => nudge(CARD_STEP_PX)} />
        </div>
      </div>
      <div
        aria-label="Testimonials"
        className="mt-12 cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing"
        ref={viewportRef}
        role="region"
      >
        <div className="flex w-max will-change-transform" ref={trackRef}>
          {/* Four copies so the row stays full on any screen up to ~4000px while the track wraps. */}
          {COPIES.map((copy) => (
            <TestimonialSet copy={copy > 0} key={copy} onPlay={setVideo} />
          ))}
        </div>
      </div>
      <Lightbox
        closeLabel="Close video"
        label={video ? `${video.name}'s testimonial` : 'Testimonial'}
        onClose={() => setVideo(null)}
        open={video !== null}
      >
        {video ? <TestimonialPlayer item={video} /> : null}
      </Lightbox>
    </section>
  );
}

function TestimonialPlayer({ item }: { item: VideoTestimonial }) {
  const embedUrl = item.vimeo ? vimeoEmbedUrl(item.vimeo) : null;

  if (embedUrl) {
    return (
      <iframe
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        className="aspect-video w-full bg-bg-scrim"
        src={embedUrl}
        title={`${item.name}, ${item.role}`}
      />
    );
  }

  if (item.video) {
    return (
      // eslint-disable-next-line jsx-a11y/media-has-caption -- testimonial captions not supplied yet
      <video
        autoPlay
        className="aspect-video w-full bg-bg-scrim"
        controls
        playsInline
        poster={item.poster}
        src={item.video}
      />
    );
  }

  return (
    <img
      alt={`${item.name}, ${item.role}`}
      className="aspect-video w-full object-cover object-[50%_20%]"
      src={item.poster}
    />
  );
}
