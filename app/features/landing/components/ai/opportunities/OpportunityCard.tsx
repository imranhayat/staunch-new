import { type FocusEvent, type PointerEvent, type ReactNode, useId, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { Appear } from '@/shared/motion/reveal';

import { CardOpenContext } from './card-open-context';

export type OpportunityShape = 'banner' | 'full' | 'half' | 'soap';

interface OpportunityCardProps {
  /** Extra classes for the card itself, e.g. a taller shape on small screens. */
  articleClassName?: string;
  /** Layers that fill the whole card behind the content (photo, gradient). */
  backdrop?: ReactNode;
  className?: string;
  delay?: number;
  /** Shown over the frosted scrim while the card is open. */
  description: string;
  /** `soap` is 540x700, `banner` 752x340, `half` 646x447 and `full` 1312x300 at the design width. */
  shape: OpportunityShape;
  title: string;
  /** The mini product UI; it stays visible, blurred, under the scrim while the card is open. */
  visual?: ReactNode;
}

const PADDING_CLASS = {
  banner: 'p-card-sm',
  full: 'p-5 md:p-7',
  half: 'p-card-md',
  soap: 'p-card-lg',
} as const;

const DESCRIPTION_CLASS = {
  banner:
    'inset-x-card-sm bottom-card-sm text-[length:clamp(var(--text-body-base),2.39cqw,var(--text-heading-sm))] leading-snug',
  full: 'inset-x-5 bottom-5 max-w-190 text-body-base md:inset-x-7 md:bottom-7 md:text-heading-sm',
  half: 'inset-x-card-md bottom-card-md text-[length:clamp(var(--text-body-base),2.79cqw,var(--text-heading-sm))] leading-snug',
  soap: 'inset-x-card-lg bottom-card-lg text-[length:clamp(var(--text-body-base),3.34cqw,var(--text-heading-sm))] leading-snug',
} as const;

const TITLE_CLASS = {
  banner: 'text-[length:clamp(var(--text-heading-sm),3.19cqw,var(--text-heading-lg))]',
  full: 'text-heading-sm md:text-heading-lg',
  half: 'text-[length:clamp(var(--text-heading-sm),3.72cqw,var(--text-heading-lg))]',
  soap: 'text-[length:clamp(var(--text-heading-sm),4.44cqw,var(--text-heading-lg))]',
} as const;

/** The full-width card has no scaled stage, so its visual needs its own layer for the scrim's backdrop blur to reach it. */
const VISUAL_CLASS = {
  banner: 'mt-card-sm',
  full: 'mt-5 transform-gpu md:mt-6',
  half: 'mt-card-sm',
  soap: 'mt-card-lg',
} as const;

const WIDTH_CLASS = {
  banner: 'max-w-188 1100:max-w-none',
  full: 'max-w-328',
  half: 'max-w-162 1100:max-w-none',
  soap: 'max-w-135 1100:max-w-none',
} as const;

const GRID_CLASS = {
  banner: '',
  full: '1100:col-span-2',
  half: '',
  soap: '1100:row-span-2 1100:h-full',
} as const;

const SHAPE_CLASS = {
  banner: 'aspect-752/340',
  full: 'md:min-h-75',
  half: 'aspect-4/3 sm:aspect-646/447',
  soap: 'aspect-540/700 max-400:aspect-540/800 1100:aspect-auto 1100:h-full',
} as const;

const FADE = 'transition-opacity duration-300 ease-out motion-reduce:transition-none';

/**
 * Dark rounded card. Hovering it, focusing it with the keyboard or tapping it lays a frosted scrim over the
 * blurred mini UI and shows a short description; the description stays in the DOM for assistive tech.
 */
export function OpportunityCard({
  articleClassName,
  backdrop,
  className,
  delay = 0,
  description,
  shape,
  title,
  visual,
}: OpportunityCardProps) {
  const id = useId();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tapped, setTapped] = useState(false);
  const open = hovered || focused || tapped;

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== 'touch') setHovered(true);
  };
  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== 'touch') setHovered(false);
  };
  // A tap, not a press: scrolling the page with a finger that started on a card must not open it. The browser
  // only sends `click` for a tap, so the pointer type is remembered from `pointerdown` and acted on at `click`.
  const pointerType = useRef('mouse');
  const onPointerDown = (event: PointerEvent) => {
    pointerType.current = event.pointerType;
  };
  const onClick = () => {
    if (pointerType.current === 'touch') setTapped((value) => !value);
  };
  const onFocus = (event: FocusEvent<HTMLElement>) => {
    if (event.currentTarget.matches(':focus-visible')) setFocused(true);
  };
  const onBlur = () => {
    setFocused(false);
    setTapped(false);
  };

  return (
    <Appear
      className={cn('w-full', GRID_CLASS[shape], className)}
      delay={delay}
      preset="lift"
      trigger="in-view"
    >
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- touch-only toggle; keyboard users open the card by focusing it */}
      <article
        aria-describedby={`${id}-description`}
        aria-labelledby={`${id}-title`}
        className={cn(
          'group @container relative isolate ml-auto mr-auto w-full overflow-hidden rounded-3xl border border-white-a10 bg-neutral-1950 text-fg-inverse outline-none',
          'focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary-light',
          WIDTH_CLASS[shape],
          SHAPE_CLASS[shape],
          articleClassName,
        )}
        data-open={open}
        onBlur={onBlur}
        onClick={onClick}
        onFocus={onFocus}
        onPointerDown={onPointerDown}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- keyboard users need focus to open the scrim
        tabIndex={0}
      >
        <CardOpenContext.Provider value={open}>
          {backdrop}
          <div
            className={cn(
              'z-10 flex flex-col',
              shape === 'full' ? 'relative' : 'absolute inset-0',
              PADDING_CLASS[shape],
            )}
          >
            {visual ? <div className={cn('order-2', VISUAL_CLASS[shape])}>{visual}</div> : null}
            <div
              aria-hidden
              className={cn(
                'pointer-events-none absolute inset-0 z-10 bg-neutral-1850-a55 opacity-0 backdrop-blur-md',
                FADE,
                'group-data-[open=true]:opacity-100',
              )}
            />
            <h3
              className={cn(
                'relative z-20 order-1 font-display font-semibold text-fg-inverse',
                TITLE_CLASS[shape],
                'leading-tight',
              )}
              id={`${id}-title`}
            >
              {title}
            </h3>
            <p
              className={cn(
                'absolute z-20 font-medium text-fg-inverse opacity-0',
                DESCRIPTION_CLASS[shape],
                FADE,
                'group-data-[open=true]:opacity-100',
              )}
              id={`${id}-description`}
            >
              {description}
            </p>
          </div>
        </CardOpenContext.Provider>
      </article>
    </Appear>
  );
}
