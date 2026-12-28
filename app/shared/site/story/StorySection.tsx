import { useInView } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { type OrbitItem, OrbitRing } from '@/shared/motion/loop/orbit-ring';
import { useReducedMotion } from '@/shared/ui/motion';

import { StoryContext } from './story-context';
import { StoryBook } from './StoryBook';
import { StoryChapterList } from './StoryChapterList';
import { CoverArt } from './StoryCover';
import type { StoryChapter, StoryCopy } from './types';

const BOOK_COUNT = 36;
const ITEM_SIZE = { height: 214, width: 150 } as const;
/** Where each chapter book rests, in the 1440 by 900 design box. */
const SPOTS = [
  { x: 270, y: 70 },
  { x: 850, y: 55 },
  { x: 1100, y: 300 },
  { x: 900, y: 600 },
  { x: 300, y: 610 },
  { x: 100, y: 320 },
] as const;
/** The ring settles on its own this long after it first comes into view. */
const AUTO_SETTLE_MS = 5000;

function bookItem(
  chapters: readonly StoryChapter[],
  slot: number,
  chapterIndex: number,
  hero: boolean,
): OrbitItem {
  const chapter = chapters[chapterIndex] ?? chapters[0];
  const spot = hero ? SPOTS[chapterIndex] : undefined;

  return {
    id: hero ? chapter.year : `${chapter.year}-${slot}`,
    node: <StoryBook chapter={chapter} hero={hero} />,
    slot,
    spot,
  };
}

/** Item order is paint order: the chapter books first, then the plain fillers, as the design lays them out. */
function buildItems(chapters: readonly StoryChapter[]): readonly OrbitItem[] {
  const perChapter = BOOK_COUNT / chapters.length;
  // Every slot except each chapter book's own (each sixth one) is filled by a plain book.
  const fillers = Array.from({ length: BOOK_COUNT }, (_, slot) => slot).filter(
    (slot) => slot % perChapter !== 0,
  );

  return [
    ...chapters.map((_, chapterIndex) =>
      bookItem(chapters, chapterIndex * perChapter, chapterIndex, true),
    ),
    ...fillers.map((slot, index) => bookItem(chapters, slot, index % chapters.length, false)),
  ];
}

/** The cover in the heading's thumbnail changes this often, in seconds. */
const THUMB_SECONDS = 0.7;
const THUMB_WIDTH = 26;
const THUMB_MARGIN = 10;

/** Writes the heading thumbnail's width, margin, fade and current cover straight to the DOM, once per frame. */
function paintThumb(thumb: HTMLElement, ease: number, time: number, covers: number) {
  const open = 1 - ease;
  const cover = Math.floor(Math.max(0, time) / THUMB_SECONDS) % covers;

  thumb.style.width = `${(open * THUMB_WIDTH).toFixed(1)}px`;
  thumb.style.margin = `0 ${(open * THUMB_MARGIN).toFixed(1)}px`;
  thumb.style.opacity = open.toFixed(2);

  if (thumb.dataset.cover !== String(cover)) {
    thumb.dataset.cover = String(cover);
    Array.from(thumb.children).forEach((layer, index) => {
      (layer as HTMLElement).style.display = index === cover ? 'block' : 'none';
    });
  }
}

function StoryRing({ chapters, copy }: { chapters: readonly StoryChapter[]; copy: StoryCopy }) {
  const items = useMemo(() => buildItems(chapters), [chapters]);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const touched = useRef(false);
  const inView = useInView(ref, { amount: 0.4, once: true });
  const [settled, setSettled] = useState(false);
  const [past, setPast] = useState(reduced);
  const [ready, setReady] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const showSettled = settled || reduced;

  useEffect(() => {
    if (!inView || reduced) return;

    const timer = window.setTimeout(() => {
      if (!touched.current) setSettled(true);
    }, AUTO_SETTLE_MS);

    return () => window.clearTimeout(timer);
  }, [inView, reduced]);

  const state = useMemo(
    () => ({ close: () => setOpenId(null), open: setOpenId, openId, ready }),
    [openId, ready],
  );

  const toggle = () => {
    touched.current = true;
    setOpenId(null);
    setSettled((value) => !value);
  };

  return (
    <StoryContext.Provider value={state}>
      <div ref={ref}>
        <OrbitRing
          className="max-900:hidden"
          itemSize={ITEM_SIZE}
          items={items}
          onFrame={({ ease, time }) => {
            if (thumbRef.current) paintThumb(thumbRef.current, ease, time, chapters.length);
            setPast(ease >= 0.5);
          }}
          onSettledChange={setReady}
          raisedId={openId}
          settled={showSettled}
        >
          <div className="absolute top-94.5 left-105 w-150 text-center">
            <h2
              className="text-h2 font-semibold whitespace-nowrap text-neutral-2200 dark:text-white"
              id="story-title"
            >
              {copy.lead}
              {past ? ' ' : ''}
              <span
                aria-hidden
                className="relative inline-block h-9 overflow-hidden rounded-xs align-[calc(--spacing(-1))] shadow-float-sm"
                ref={thumbRef}
              >
                {chapters.map((chapter) => (
                  <span className="absolute inset-0 hidden" key={chapter.year}>
                    <CoverArt cover={chapter.cover} />
                  </span>
                ))}
              </span>
              <span className="text-primary">{copy.tail}</span>
            </h2>
            <p className="mx-auto mt-2.5 mb-5.5 max-w-100 text-body-lg text-neutral-900 dark:text-neutral-400">
              {copy.description}
            </p>
            <CtaButton
              className="[--_bg:var(--color-neutral-2200)] dark:[--_bg:var(--color-white-a14)]"
              onClick={toggle}
              size="md"
              variant="site-glass"
            >
              {past ? copy.action.close : copy.action.open}
            </CtaButton>
          </div>
        </OrbitRing>
      </div>
    </StoryContext.Provider>
  );
}

export function StorySection({
  chapters,
  className,
  copy,
}: {
  chapters: readonly StoryChapter[];
  /** Merged over the section's own classes, e.g. to set its outer spacing from the page. */
  className?: string;
  copy: StoryCopy;
}) {
  return (
    <section
      aria-labelledby="story-title"
      className={cn(
        'relative overflow-hidden bg-neutral-100 py-16 dark:bg-neutral-2200 max-900:px-(--page-gutter) 900:py-0',
        className,
      )}
      data-nav-tone="on-light"
      id={copy.id}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-75 bg-linear-to-b from-transparent to-primary-a16"
      />
      <StoryRing chapters={chapters} copy={copy} />
      <StoryChapterList chapters={chapters} copy={copy} />
    </section>
  );
}
