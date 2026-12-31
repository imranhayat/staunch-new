import { useMotionValueEvent } from 'motion/react';
import { type ReactNode, useRef, useState } from 'react';

import { useMediaQuery } from '@/shared/lib/use-media-query';
import { cn } from '@/shared/lib/utils';
import { MobileAccordion, MobileAccordionMedia } from '@/shared/motion/reveal/mobile-accordion';
import { useStickyProgress } from '@/shared/motion/scroll/use-sticky-progress';
import { useReducedMotion } from '@/shared/ui/motion';

export type AccordionPanel = {
  id: string;
  /** Vertical label shown while the panel is closed; also the button's name. */
  label: string;
  /** Counter shown top right while open, e.g. `01 / 05`. Leave out for no counter. */
  tag?: string;
  title: string;
  /** Supporting copy under the title. Leave out to show the title alone. */
  text?: string;
  /** Background picture (an `<img>` with `size-full object-cover`). */
  image: ReactNode;
};

export type PanelAccordionProps = {
  panels: readonly AccordionPanel[];
  /** Accessible name of a closed panel's button. */
  buttonLabel?: (panel: AccordionPanel) => string;
  /** Replaces the gradient that darkens an open panel's picture behind its copy (gradient utilities). */
  shadeClassName?: string;
  /** Extra classes for the open panel's description (size, line height). */
  textClassName?: string;
  /** Replaces the closed strip's width (a `basis-*` class); the default is 96px. */
  stripClassName?: string;
  /** Replaces the closed strip's vertical label type (size and weight). */
  labelClassName?: string;
  /** Closed strips stay sharp and are only dimmed (instead of blurred and zoomed), so the photo still reads. */
  sharpClosed?: boolean;
  /** Slower open and close (1.5s instead of 0.9s) for panels that open on hover. */
  slow?: boolean;
  /** Index of the panel that is open on load. */
  defaultOpen?: number;
  /** Pinned scroll that steps through all panels, px. Use 0 to skip the pin: panels then open on click only. */
  scrollLength?: number;
  /** Heading block shown above the panels inside the pinned stage. */
  heading?: ReactNode;
  className?: string;
};

const DESKTOP_QUERY = '(min-width: 900px)';
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

/** Class sets for the two speeds; the full class names stay static so Tailwind finds them. */
const SPEED = {
  fast: {
    fade: 'duration-[600ms]',
    openText: 'opacity-100 delay-[350ms] duration-[600ms]',
    panel: 'duration-[900ms]',
    textLift: 'duration-[800ms]',
  },
  slow: {
    fade: 'duration-[1000ms]',
    openText: 'opacity-100 delay-[600ms] duration-[1000ms]',
    panel: 'duration-[1500ms]',
    textLift: 'duration-[1300ms]',
  },
} as const;

function Panel({
  buttonLabel,
  index,
  onOpen,
  open,
  panel,
  labelClassName,
  shadeClassName,
  sharpClosed,
  slow,
  stripClassName,
  textClassName,
}: {
  buttonLabel: (panel: AccordionPanel) => string;
  index: number;
  onOpen: (index: number) => void;
  open: boolean;
  panel: AccordionPanel;
  labelClassName: string;
  shadeClassName: string;
  sharpClosed?: boolean;
  slow: boolean;
  stripClassName: string;
  textClassName?: string;
}) {
  const speed = SPEED[slow ? 'slow' : 'fast'];

  return (
    <div
      // A mouse opens a strip on hover; touch and keyboard still use the button below.
      onPointerEnter={(event) => {
        if (open || event.pointerType !== 'mouse' || !window.matchMedia(DESKTOP_QUERY).matches)
          return;
        onOpen(index);
      }}
      className={cn(
        'group/panel relative min-w-0 overflow-hidden rounded-3xl bg-neutral-2200 transition-[flex-basis]',
        speed.panel,
        EASE,
        open ? '900:flex-[1_1_0]' : cn('900:grow-0 shrink-0', stripClassName),
      )}
    >
      <div
        className={cn(
          'absolute inset-0 transition-[filter,transform] [&_img]:object-cover',
          speed.panel,
          EASE,
          open
            ? 'scale-100 filter-none'
            : sharpClosed
              ? 'scale-100 brightness-[0.6] saturate-[0.9] group-hover/panel:brightness-[0.75]'
              : 'scale-[1.12] blur-sm brightness-[0.55] saturate-[0.9] group-hover/panel:blur-xs group-hover/panel:brightness-[0.7]',
        )}
      >
        {panel.image}
      </div>
      <div
        aria-hidden
        className={cn(
          'absolute inset-0 bg-linear-to-t transition-opacity',
          speed.fade,
          shadeClassName,
          open ? 'opacity-100' : 'opacity-0',
        )}
      />
      <button
        aria-expanded={open}
        aria-label={buttonLabel(panel)}
        className={cn(
          'absolute inset-0 z-3 size-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white',
          open && 'pointer-events-none cursor-default',
        )}
        onClick={() => onOpen(index)}
        type="button"
      />
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-0 transition-opacity duration-[350ms]',
          open && 'opacity-0',
        )}
      >
        <span
          className={cn(
            'absolute top-8 left-1/2 -translate-x-1/2 rotate-180 font-display leading-none tracking-[-0.01em] whitespace-nowrap text-white [writing-mode:vertical-rl]',
            labelClassName,
          )}
        >
          {panel.label}
        </span>
      </div>
      <div
        className={cn(
          'pointer-events-none absolute inset-0 z-2 transition-opacity',
          open ? speed.openText : 'opacity-0 duration-[250ms]',
        )}
      >
        {panel.tag ? (
          <span className="absolute top-7 right-7 font-display text-body-lg leading-none text-white">
            {panel.tag}
          </span>
        ) : null}
        <div className="absolute right-10 bottom-11 left-10 max-w-140">
          <h3
            className={cn(
              'm-0 text-h4 font-normal text-white transition-transform',
              speed.textLift,
              EASE,
              open ? 'translate-y-0' : 'translate-y-6',
            )}
          >
            {panel.title}
          </h3>
          {panel.text ? (
            <p
              className={cn(
                'mt-3.5 max-w-120 font-display text-body-lg leading-6 text-white/85 transition-transform delay-[60ms]',
                speed.textLift,
                textClassName,
                EASE,
                open ? 'translate-y-0' : 'translate-y-6',
              )}
            >
              {panel.text}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/**
 * Pinned accordion of tall panels (catalog name: panel-accordion): one panel is open, the rest are narrow strips with a
 * vertical label whose picture is blurred and dimmed. Scrolling the pinned stage steps through the panels; clicking one opens it.
 * The open panel widens (0.9s), the picture sharpens and the copy lifts in. Below 900px it becomes a tap-to-open list (like the AI industries section) that scrolling never changes.
 */
const DEFAULT_SHADE = 'from-neutral-2200 via-neutral-2200/15 to-neutral-2200/45';
const challengeLabel = (panel: AccordionPanel) => `Show challenge: ${panel.label}`;

export function PanelAccordion({
  buttonLabel = challengeLabel,
  className,
  defaultOpen = 0,
  heading,
  panels,
  labelClassName = 'text-heading-sm',
  shadeClassName = DEFAULT_SHADE,
  sharpClosed = false,
  slow = false,
  stripClassName = 'basis-24',
  textClassName,
  scrollLength = 2000,
}: PanelAccordionProps) {
  const reduced = useReducedMotion();
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(defaultOpen);
  const lastScrolled = useRef(0);
  const px = useStickyProgress(trackRef, 20, scrollLength);
  const count = panels.length;
  const panelById = (id: string) => panels.find((entry) => entry.id === id) ?? panels[0]!;
  const pinned = !reduced && scrollLength > 0;

  useMotionValueEvent(px, 'change', (value) => {
    if (!pinned || !desktop) return;
    const next = Math.min(count - 1, Math.max(0, Math.floor(value / (scrollLength / count))));
    if (next === lastScrolled.current) return;
    lastScrolled.current = next;
    setActive(next);
  });

  return (
    <div className={cn('relative', className)} ref={trackRef}>
      <div className={cn(pinned && '900:sticky 900:top-5')}>
        {heading}
        <div className="hidden h-auto 900:flex 900:h-[clamp(--spacing(95),calc(100vh---spacing(75)),--spacing(180))] 900:flex-row 900:gap-3">
          {panels.map((panel, index) => (
            <Panel
              buttonLabel={buttonLabel}
              index={index}
              key={panel.id}
              onOpen={setActive}
              open={index === active}
              panel={panel}
              labelClassName={labelClassName}
              shadeClassName={shadeClassName}
              sharpClosed={sharpClosed}
              slow={slow}
              stripClassName={stripClassName}
              textClassName={textClassName}
            />
          ))}
        </div>
        <MobileAccordion
          buttonLabel={(item) => buttonLabel({ ...panelById(item.id), label: item.title })}
          className="900:hidden"
          items={panels.map((panel) => ({
            content: (
              <>
                <MobileAccordionMedia>{panel.image}</MobileAccordionMedia>
                {panel.text ? (
                  <p className="mt-4 mb-0 font-display text-body-lg leading-6 text-white/85">
                    {panel.text}
                  </p>
                ) : null}
              </>
            ),
            id: panel.id,
            tag: panel.tag,
            title: panel.title,
          }))}
        />
      </div>
      {pinned ? (
        <div aria-hidden className="hidden 900:block" style={{ height: scrollLength }} />
      ) : null}
    </div>
  );
}
