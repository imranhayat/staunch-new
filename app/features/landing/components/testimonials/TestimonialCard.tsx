import { cn } from '@/shared/lib/utils';

import type { Testimonial, TestimonialTone, VideoTestimonial } from '../../closing-types';
import { TestimonialVideo } from './TestimonialVideo';

const toneClass: Record<TestimonialTone, string> = {
  cream: 'bg-warning-soft dark:bg-neutral-1600',
  lilac: 'bg-primary-soft dark:bg-primary-a20',
  teal: 'bg-neutral-200 dark:bg-neutral-1550',
};

interface TestimonialCardProps {
  item: Testimonial;
  onPlay: (item: VideoTestimonial) => void;
  tabbable?: boolean;
}

export function TestimonialCard({ item, onPlay, tabbable = true }: TestimonialCardProps) {
  if (item.kind === 'video') {
    return <TestimonialVideo item={item} onPlay={() => onPlay(item)} tabbable={tabbable} />;
  }

  return (
    <figure
      className={cn(
        'flex h-100 flex-col rounded-lg p-6 text-neutral-2200 dark:text-white transition-shadow duration-base ease-standard hover:shadow-inset-ring motion-reduce:transition-none',
        toneClass[item.tone],
      )}
    >
      <span className="block size-10 shrink-0 overflow-hidden rounded-full bg-white">
        <img
          alt=""
          className="size-full object-contain object-bottom"
          height={40}
          loading="lazy"
          src={item.avatar}
          width={40}
        />
      </span>
      <blockquote className="mt-6 flex flex-col text-body-lg font-medium tracking-tight">
        {item.quote.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </blockquote>
      <figcaption className="mt-auto flex flex-col gap-1">
        <p className="text-body-base leading-5 font-medium tracking-tight">{item.name}</p>
        <p className="text-body-sm leading-4 tracking-tight">{item.role}</p>
      </figcaption>
    </figure>
  );
}
