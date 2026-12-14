import { type FocusEvent, type PointerEvent, type ReactNode, useId, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { Appear } from '@/shared/motion/reveal';

import { CardOpenContext } from './card-open-context';

interface OpportunityCardProps {
  /** Layers that fill the whole card behind the content (photo, gradient). */
  backdrop?: ReactNode;
  className?: string;
  delay?: number;
  /** Shown pinned to the bottom of the violet hover face. */
  description: string;
  /** `tall` is the 424x540 card, `wide` the 646x447 one. */
  shape: 'tall' | 'wide';
  title: string;
  /** The mini product UI; it fades out while the hover face is shown. */
  visual?: ReactNode;
}

const PADDING_CLASS = { tall: 'p-[6.6cqw]', wide: 'p-[4.33cqw]' } as const;
const DESCRIPTION_CLASS = {
  tall: 'inset-x-[6.6cqw] bottom-[6.6cqw]',
  wide: 'inset-x-[4.33cqw] bottom-[4.33cqw]',
} as const;
const VISUAL_CLASS = { tall: 'mt-auto', wide: 'mt-[3.72cqw]' } as const;

const GRID_CLASS = {
  tall: 'sm:max-[1099px]:col-span-6 min-[1100px]:col-span-4',
  wide: 'sm:max-[1099px]:col-span-12 min-[1100px]:col-span-6',
} as const;

const SHAPE_CLASS = {
  tall: 'aspect-[424/540] max-w-[424px] min-[1100px]:max-w-none',
  wide: 'aspect-[646/447] max-w-[646px] min-[1100px]:max-w-none',
} as const;

const FADE = 'transition-opacity duration-300 ease-out motion-reduce:transition-none';

/**
 * Rounded glass card. Hovering it, focusing it with the keyboard or tapping it swaps the mini UI for a
 * solid violet face with a short description; the description stays in the DOM for assistive tech.
 */
export function OpportunityCard({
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
          'group @container relative isolate mx-auto w-full overflow-hidden rounded-site-rim border border-site-glass-stroke bg-site-glass-10 text-fg-inverse outline-none',
          'transition-[border-color,box-shadow] duration-300 ease-out motion-reduce:transition-none',
          'data-[open=true]:border-transparent data-[open=true]:shadow-site-ai-opp-hover-glow',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-brand-lighter',
          SHAPE_CLASS[shape],
        )}
        data-open={open}
        onBlur={onBlur}
        onClick={onClick}
        onFocus={onFocus}
        onPointerDown={onPointerDown}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- keyboard users need focus to open the hover face
        tabIndex={0}
      >
        <CardOpenContext.Provider value={open}>
          {backdrop}
          <div
            aria-hidden
            className={cn(
              'pointer-events-none absolute inset-0 z-10 bg-site-brand-lighter opacity-0',
              FADE,
              'group-data-[open=true]:opacity-100',
            )}
          />
          <div className={cn('absolute inset-0 z-20 flex flex-col', PADDING_CLASS[shape])}>
            <h3
              className={cn(
                'font-site-heading font-semibold text-fg-inverse transition-colors duration-300 ease-out motion-reduce:transition-none',
                'group-data-[open=true]:text-site-text-dark',
                shape === 'wide'
                  ? 'text-[length:clamp(1.125rem,3.72cqw,1.5rem)]'
                  : 'text-[length:clamp(1.125rem,5.66cqw,1.5rem)]',
                'leading-[1.25]',
              )}
              id={`${id}-title`}
            >
              {title}
            </h3>
            {visual ? (
              <div className={cn(VISUAL_CLASS[shape], FADE, 'group-data-[open=true]:opacity-0')}>
                {visual}
              </div>
            ) : null}
            <p
              className={cn(
                'absolute text-site-ai-opp-desc font-medium text-site-text-dark opacity-0',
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
