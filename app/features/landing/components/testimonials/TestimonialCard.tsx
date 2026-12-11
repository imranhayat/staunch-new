import { cn } from '@/shared/lib/utils';

import type { Testimonial, TestimonialTone, VideoTestimonial } from '../../closing-types';
import { TestimonialVideo } from './TestimonialVideo';

const toneClass: Record<TestimonialTone, string> = {
  cream: 'bg-site-card-cream',
  lilac: 'bg-site-card-lilac',
  teal: 'bg-site-card-teal',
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
        'flex h-[400px] flex-col rounded-2xl p-6 text-site-text-dark transition-shadow duration-base ease-standard hover:shadow-site-card motion-reduce:transition-none',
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
      <blockquote className="mt-6 flex flex-col text-site-body font-medium tracking-[-0.25px]">
        {item.quote.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </blockquote>
      <figcaption className="mt-auto flex flex-col gap-1">
        <p className="text-sm leading-5 font-medium tracking-[-0.25px]">{item.name}</p>
        <p className="text-xs leading-4 tracking-[-0.25px]">{item.role}</p>
      </figcaption>
    </figure>
  );
}
