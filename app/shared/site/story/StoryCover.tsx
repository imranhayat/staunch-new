import { cn } from '@/shared/lib/utils';

import type { StoryChapter } from './types';

const INK = {
  dark: 'text-neutral-2200',
  light: 'text-white',
} as const;

/** The art behind a book cover. Photos get a violet wash at the top and bottom so the lettering reads. */
export function CoverArt({ cover }: { cover: StoryChapter['cover'] }) {
  if (cover.kind === 'photo') {
    return (
      <>
        <img
          alt=""
          className="absolute inset-0 size-full object-cover"
          decoding="async"
          draggable={false}
          loading="lazy"
          src={cover.src}
        />
        <div className="absolute inset-0 bg-linear-to-b from-primary-950/70 via-transparent via-30% to-primary-950/85 to-100%" />
      </>
    );
  }

  if (cover.kind === 'glow') {
    return (
      <div className="absolute inset-0 bg-white bg-radial-[at_58%_56%] from-primary from-0% via-primary/55 via-22% to-transparent to-48%" />
    );
  }

  return (
    <div className="absolute inset-0 bg-primary-300 bg-[repeating-linear-gradient(135deg,transparent_0_--spacing(4),var(--color-black-a14)_--spacing(4)_--spacing(4.5))]" />
  );
}

export function coverInk(cover: StoryChapter['cover']) {
  return cover.kind === 'photo' ? INK.light : INK.dark;
}

export function CoverLabel({
  chapter,
  compact = false,
}: {
  chapter: StoryChapter;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        'relative flex h-full flex-col justify-between',
        compact ? 'p-1.5 pl-2.5 sm:p-3 sm:pl-4' : 'py-4 pr-3.5 pl-5.5',
        coverInk(chapter.cover),
      )}
    >
      <span
        className={cn(
          'font-display font-semibold',
          compact
            ? 'text-body-base tracking-tight sm:text-heading-md'
            : 'text-4xl leading-9 tracking-[-0.03em]',
        )}
      >
        {chapter.year}
      </span>
      <span
        className={cn(
          'font-display font-semibold uppercase',
          compact
            ? 'text-xxs max-sm:tracking-tighter sm:text-body-sm'
            : 'text-body-base leading-4.5',
        )}
      >
        {chapter.title}
      </span>
    </div>
  );
}
