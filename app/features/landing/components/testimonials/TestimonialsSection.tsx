import { useState } from 'react';

import { cn } from '@/shared/lib/utils';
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

/** Start with the first card lined up under the heading, wherever the page margin puts it. */
const alignWithHeading = () =>
  -(document.getElementById('testimonials-title')?.getBoundingClientRect().left ?? 0);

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

interface TestimonialsSectionProps {
  /** Merged over the section's own classes, e.g. to set its outer spacing from the page. */
  className?: string;
}

export function TestimonialsSection({ className }: TestimonialsSectionProps) {
  const { nudge, trackRef, viewportRef } = useDragMarquee({
    speed: 32,
    startOffset: alignWithHeading,
  });
  const [video, setVideo] = useState<VideoTestimonial | null>(null);

  return (
    <section
      aria-labelledby="testimonials-title"
      className={cn(
        'overflow-x-clip bg-white pt-(--section-gap) pb-0 text-neutral-1400 dark:bg-neutral-2200 dark:text-white',
        className,
      )}
      id="testimonials"
    >
      <div className="flex items-end justify-between gap-3 md:items-start ps-[max(var(--page-gutter),calc((100%-var(--container-content))/2))] pe-[max(var(--page-gutter),calc((100%-var(--container-content))/2))]">
        <div>
          <p className="font-display text-body-base leading-4 tracking-wider uppercase">
            {TESTIMONIALS_COPY.label}
          </p>
          <h2 className="pt-2 text-h2 font-medium" id="testimonials-title">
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
