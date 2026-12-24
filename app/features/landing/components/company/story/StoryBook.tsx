import { cn } from '@/shared/lib/utils';

import type { StoryChapter } from '../../../company-story-content';
import { useStory } from './story-context';
import { CoverArt, CoverLabel } from './StoryCover';

interface StoryBookProps {
  chapter: StoryChapter;
  /** A chapter book opens on hover, focus and tap once the ring has settled; the others only orbit. */
  hero: boolean;
}

/** Depth of the turn: the cover is a direct child of the box that carries this perspective. */
const BOOK_PERSPECTIVE = 900;

const SPINE = {
  bright: 'bg-primary',
  dark: 'bg-neutral-2200',
  deep: 'bg-primary-pressed',
} as const;

/** The cover turns edge-on and fades while the page text slides in beside the spine. */
const COVER_BASE =
  'absolute inset-0 origin-left overflow-hidden rounded-r-sm rounded-l-xs shadow-float [transform:rotateY(var(--tilt))] motion-reduce:transition-none';
const COVER_CLOSING = '[transition:transform_550ms_cubic-bezier(0.6,0,0.2,1),opacity_300ms_ease]';
/** Opening holds the fade for 250ms so the cover is still visible while it turns. */
const COVER_OPENING =
  '[transform:rotateY(-88deg)] opacity-0 [transition:transform_550ms_cubic-bezier(0.6,0,0.2,1),opacity_300ms_ease_250ms]';

interface BookInnerProps extends StoryBookProps {
  isOpen: boolean;
}

function BookInner({ chapter, hero, isOpen }: BookInnerProps) {
  return (
    <>
      {hero ? (
        <div
          aria-hidden
          className={cn(
            'absolute top-0 left-0 grid h-full w-5 place-items-center font-label text-xxs tracking-wider text-white shadow-float-sm [writing-mode:vertical-rl] motion-reduce:transition-none',
            SPINE[chapter.spine],
            isOpen
              ? 'opacity-100 [transition:opacity_250ms_ease_200ms]'
              : 'opacity-0 [transition:opacity_250ms_ease]',
          )}
        >
          {chapter.year}
        </div>
      ) : null}
      <div aria-hidden className={cn(COVER_BASE, isOpen ? COVER_OPENING : COVER_CLOSING)}>
        <CoverArt cover={chapter.cover} />
        <CoverLabel chapter={chapter} />
        <div className="absolute inset-y-0 left-0 w-2.25 bg-black-a24" />
        <div className="absolute inset-y-0 left-2.25 w-px bg-white-a25" />
      </div>
      {hero ? (
        <div
          aria-hidden={!isOpen}
          className={cn(
            'pointer-events-none absolute top-0 left-8.5 w-69 text-left motion-reduce:transition-none',
            isOpen
              ? 'translate-x-0 opacity-100 [transition:opacity_350ms_ease_280ms,translate_450ms_ease_280ms]'
              : '-translate-x-3.5 opacity-0 [transition:opacity_350ms_ease,translate_450ms_ease]',
          )}
        >
          <h3 className="mb-1 font-display text-heading-md leading-6.25 font-semibold text-neutral-2200 dark:text-white">
            {chapter.title}
          </h3>
          <p className="mb-2.5 font-label text-body-sm font-medium text-primary-pressed dark:text-primary-300">
            {chapter.year}
          </p>
          <p className="mb-3 text-body-sm leading-5 text-neutral-1050 dark:text-neutral-400">
            {chapter.text}
          </p>
          <p className="font-label text-xxs leading-4.5 font-medium text-primary-pressed dark:text-primary-300">
            {chapter.tags}
          </p>
        </div>
      ) : null}
    </>
  );
}

export function StoryBook({ chapter, hero }: StoryBookProps) {
  const { close, open, openId, ready } = useStory();
  const isOpen = hero && ready && openId === chapter.year;

  if (!hero) {
    return (
      <div aria-hidden className="relative size-full" style={{ perspective: BOOK_PERSPECTIVE }}>
        <BookInner chapter={chapter} hero={false} isOpen={false} />
      </div>
    );
  }

  return (
    <div
      aria-expanded={ready ? isOpen : undefined}
      aria-label={`${chapter.year}: ${chapter.title}. ${chapter.text}`}
      className={cn('relative size-full outline-offset-6', ready && 'cursor-pointer')}
      onBlur={ready ? close : undefined}
      onClick={ready ? () => open(chapter.year) : undefined}
      onFocus={ready ? () => open(chapter.year) : undefined}
      onKeyDown={(event) => {
        if (event.key === 'Escape') close();
      }}
      onPointerEnter={ready ? () => open(chapter.year) : undefined}
      onPointerLeave={ready ? close : undefined}
      role="button"
      style={{ perspective: BOOK_PERSPECTIVE }}
      tabIndex={ready ? 0 : -1}
    >
      <BookInner chapter={chapter} hero isOpen={isOpen} />
    </div>
  );
}
