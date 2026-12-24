import { Appear } from '@/shared/motion/reveal';

import { CoverArt, CoverLabel } from './StoryCover';
import type { StoryChapter, StoryCopy } from './types';

/** Below 900px the ring does not fit, so the six chapters read as a list. The book cover keeps its portrait shape: beside the text from 380px, centred above it on narrower screens. */
export function StoryChapterList({
  chapters,
  copy,
}: {
  chapters: readonly StoryChapter[];
  copy: StoryCopy;
}) {
  return (
    <div className="relative mx-auto max-w-160 px-6 900:hidden">
      <h2 className="text-center font-display text-display font-semibold tracking-tight text-neutral-2200 dark:text-white">
        {copy.lead} <span className="text-primary">{copy.tail}</span>
      </h2>
      <p className="mx-auto mt-3 max-w-100 text-center text-body-lg text-neutral-1000 dark:text-neutral-400">
        {copy.description}
      </p>
      <ol className="mt-10 flex flex-col gap-4">
        {chapters.map((chapter) => (
          <Appear
            as="li"
            className="flex flex-col gap-4 rounded-2xl 380:flex-row bg-white p-3 shadow-card dark:bg-neutral-1850"
            key={chapter.year}
            preset="lift"
            trigger="in-view"
          >
            <div
              aria-hidden
              className="relative mx-auto h-56 w-40 shrink-0 380:mx-0 380:h-36 380:w-26 overflow-hidden rounded-r-md rounded-l-xs shadow-float-sm"
            >
              <CoverArt cover={chapter.cover} />
              <CoverLabel chapter={chapter} compact />
            </div>
            <div className="flex min-w-0 flex-col py-1">
              <p className="font-label text-body-base text-primary-pressed dark:text-primary-300">
                {chapter.year}
              </p>
              <h3 className="mt-0.5 font-display text-heading-sm font-semibold text-neutral-2200 dark:text-white">
                {chapter.title}
              </h3>
              <p className="mt-2 text-body-base text-neutral-1000 dark:text-neutral-400">
                {chapter.text}
              </p>
              <p className="mt-auto pt-3 font-label text-body-sm text-primary-pressed dark:text-primary-300">
                {chapter.tags}
              </p>
            </div>
          </Appear>
        ))}
      </ol>
    </div>
  );
}
