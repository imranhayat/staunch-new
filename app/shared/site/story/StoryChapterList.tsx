import { useState } from 'react';

import { cn } from '@/shared/lib/utils';

import { CoverArt, CoverLabel } from './StoryCover';
import type { StoryChapter, StoryCopy } from './types';

/** Where each book sits in the ring: three rows around the heading, two books on the top and bottom rows. */
const BOOK_SPOT = [
  'col-span-2 col-start-1 row-start-1',
  'col-span-2 col-start-3 row-start-1',
  'col-start-4 row-start-2',
  'col-span-2 col-start-3 row-start-3',
  'col-span-2 col-start-1 row-start-3',
  'col-start-1 row-start-2',
] as const;

/**
 * Below 900px the orbit does not fit: the six books sit around the heading as on desktop, and a tap opens
 * that chapter underneath. The first chapter starts open.
 */
export function StoryChapterList({
  chapters,
  copy,
}: {
  chapters: readonly StoryChapter[];
  copy: StoryCopy;
}) {
  const [openYear, setOpenYear] = useState(chapters[0]?.year);

  return (
    <div className="relative mx-auto max-w-140 900:hidden">
      <h2 className="absolute top-33.5 left-1/2 z-1 w-34 -translate-x-1/2 text-center text-h2 font-semibold text-neutral-2200 sm:top-56 sm:w-65 dark:text-white">
        {copy.lead} <span className="text-primary">{copy.tail}</span>
      </h2>
      <p className="absolute top-43.5 left-1/2 z-1 m-0 w-34 -translate-x-1/2 text-center text-body-sm leading-4.5 text-neutral-1000 sm:top-69.5 sm:w-60 sm:text-body-lg sm:leading-6 dark:text-neutral-400">
        {copy.description}
      </p>
      <ol className="grid grid-cols-4 grid-rows-[--spacing(28)_--spacing(46)_--spacing(28)_auto] items-center justify-items-center sm:grid-rows-[--spacing(46.5)_--spacing(55)_--spacing(46.5)_auto]">
        {chapters.map((chapter, index) => {
          const isOpen = chapter.year === openYear;

          return (
            <li className="contents" key={chapter.year}>
              <button
                aria-label={`${chapter.year}: ${chapter.title}`}
                aria-pressed={isOpen}
                className={cn(
                  'relative h-25 w-17.5 cursor-pointer overflow-hidden rounded-r-md rounded-l-xs shadow-float-sm transition-[translate,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary sm:h-41 sm:w-28.5 motion-reduce:transition-none',
                  BOOK_SPOT[index],
                  isOpen &&
                    '-translate-y-1.5 shadow-popup outline-2 outline-offset-3 outline-primary',
                )}
                onClick={() => setOpenYear(chapter.year)}
                type="button"
              >
                <CoverArt cover={chapter.cover} />
                <CoverLabel chapter={chapter} compact />
              </button>
              <div
                className="col-span-4 col-start-1 row-start-4 mt-6 flex min-h-62 flex-col rounded-xl border-l-4 border-primary bg-white px-5 py-4 text-left shadow-card sm:min-h-44 dark:bg-neutral-1850"
                hidden={!isOpen}
              >
                <p className="font-label text-body-base text-primary-pressed dark:text-primary-300">
                  {chapter.year}
                </p>
                <h3 className="mt-0.5 text-h4 font-semibold text-neutral-2200 dark:text-white">
                  {chapter.title}
                </h3>
                <p className="mt-2 text-body-base text-neutral-1000 dark:text-neutral-400">
                  {chapter.text}
                </p>
                <p className="mt-auto pt-3 font-label text-body-sm text-primary-pressed dark:text-primary-300">
                  {chapter.tags}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
