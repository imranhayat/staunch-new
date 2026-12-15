import { useMotionValueEvent } from 'motion/react';
import { type ReactNode, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { MobileAccordion, MobileAccordionMedia } from '@/shared/motion/reveal/mobile-accordion';
import { useStickyProgress } from '@/shared/motion/scroll/use-sticky-progress';
import { useReducedMotion } from '@/shared/ui/motion';

export type AccordionPanel = {
  id: string;
  /** Vertical label shown while the panel is closed; also the button's name. */
  label: string;
  /** Counter shown top right while open, e.g. `01 / 05`. */
  tag: string;
  title: string;
  text: string;
  /** Background picture (an `<img>` with `size-full object-cover`). */
  image: ReactNode;
};

export type PanelAccordionProps = {
  panels: readonly AccordionPanel[];
  /** Pinned scroll that steps through all panels, px. */
  scrollLength?: number;
  /** Heading block shown above the panels inside the pinned stage. */
  heading?: ReactNode;
  className?: string;
};

const DESKTOP_QUERY = '(min-width: 900px)';
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

function Panel({
  index,
  onOpen,
  open,
  panel,
}: {
  index: number;
  onOpen: (index: number) => void;
  open: boolean;
  panel: AccordionPanel;
}) {
  return (
    <div
      className={cn(
        'group/panel relative min-w-0 overflow-hidden rounded-[28px] bg-site-cs-panel transition-[flex-basis] duration-[900ms]',
        EASE,
        open ? 'min-[900px]:flex-[1_1_0]' : 'min-[900px]:flex-[0_0_96px]',
      )}
    >
      <div
        className={cn(
          'absolute inset-0 transition-[filter,transform] duration-[900ms] [&_img]:object-cover',
          EASE,
          open
            ? 'scale-100 filter-none'
            : 'scale-[1.12] blur-[7px] brightness-[0.55] saturate-[0.9] group-hover/panel:blur-[4px] group-hover/panel:brightness-[0.7]',
        )}
      >
        {panel.image}
      </div>
      <div
        aria-hidden
        className={cn(
          'absolute inset-0 bg-linear-to-t from-site-cs-panel-shade via-site-cs-panel-shade/15 to-site-cs-panel-shade/45 transition-opacity duration-[600ms]',
          open ? 'opacity-100' : 'opacity-0',
        )}
      />
      <button
        aria-expanded={open}
        aria-label={`Show challenge: ${panel.label}`}
        className={cn(
          'absolute inset-0 z-[3] size-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-site-bg-light',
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
        <span className="absolute top-8 left-1/2 -translate-x-1/2 rotate-180 font-site-heading text-[18px] leading-none tracking-[-0.01em] whitespace-nowrap text-site-bg-light [writing-mode:vertical-rl]">
          {panel.label}
        </span>
      </div>
      <div
        className={cn(
          'pointer-events-none absolute inset-0 z-[2] transition-opacity',
          open ? 'opacity-100 delay-[350ms] duration-[600ms]' : 'opacity-0 duration-[250ms]',
        )}
      >
        <span className="absolute top-7 right-7 font-site-heading text-[15px] leading-none text-site-bg-light">
          {panel.tag}
        </span>
        <div className="absolute right-10 bottom-11 left-10 max-w-[560px]">
          <h3
            className={cn(
              'm-0 font-site-heading text-[clamp(26px,2.5vw,34px)] leading-[1.15] font-normal tracking-[-0.03em] text-site-bg-light transition-transform duration-[800ms]',
              EASE,
              open ? 'translate-y-0' : 'translate-y-6',
            )}
          >
            {panel.title}
          </h3>
          <p
            className={cn(
              'mt-3.5 max-w-[480px] font-site-heading text-[16px] leading-6 text-site-bg-light/85 transition-transform delay-[60ms] duration-[800ms]',
              EASE,
              open ? 'translate-y-0' : 'translate-y-6',
            )}
          >
            {panel.text}
          </p>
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
export function PanelAccordion({
  className,
  heading,
  panels,
  scrollLength = 2000,
}: PanelAccordionProps) {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const lastScrolled = useRef(0);
  const px = useStickyProgress(trackRef, 20, scrollLength);
  const count = panels.length;
  const pinned = !reduced;

  useMotionValueEvent(px, 'change', (value) => {
    if (!pinned || !window.matchMedia(DESKTOP_QUERY).matches) return;
    const next = Math.min(count - 1, Math.max(0, Math.floor(value / (scrollLength / count))));
    if (next === lastScrolled.current) return;
    lastScrolled.current = next;
    setActive(next);
  });

  return (
    <div className={cn('relative', className)} ref={trackRef}>
      <div className={cn(pinned && 'min-[900px]:sticky min-[900px]:top-5')}>
        {heading}
        <div className="hidden h-auto min-[900px]:flex min-[900px]:h-[clamp(380px,calc(100vh-300px),720px)] min-[900px]:flex-row min-[900px]:gap-3">
          {panels.map((panel, index) => (
            <Panel
              index={index}
              key={panel.id}
              onOpen={setActive}
              open={index === active}
              panel={panel}
            />
          ))}
        </div>
        <MobileAccordion
          buttonLabel={(item) => `Show challenge: ${item.title}`}
          className="min-[900px]:hidden"
          items={panels.map((panel) => ({
            content: (
              <>
                <MobileAccordionMedia>{panel.image}</MobileAccordionMedia>
                <p className="mt-4 mb-0 font-site-heading text-[16px] leading-6 text-site-bg-light/85">
                  {panel.text}
                </p>
              </>
            ),
            id: panel.id,
            tag: panel.tag,
            title: panel.title,
          }))}
        />
      </div>
      {pinned ? (
        <div aria-hidden className="hidden min-[900px]:block" style={{ height: scrollLength }} />
      ) : null}
    </div>
  );
}
