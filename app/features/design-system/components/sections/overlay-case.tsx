import { type ReactElement, type ReactNode, useCallback, useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { useIsolatedCase } from '@/features/design-system/dsCaseStore';
import { Button } from '@/shared/ui/button';

export interface OverlayCaseContext {
  /** Case root in isolation (the overlay portals into it); `undefined` on the page (portals to body). */
  container: HTMLElement | undefined;
  /** False only in isolation, where the overlay is held open for the compare harness. */
  interactive: boolean;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  /** The real trigger button, for `trigger="slot"`; the caller wraps it in its own `*Trigger asChild`. */
  trigger: ReactElement | null;
}

interface OverlayCaseProps {
  /** Renders the real overlay. In isolation it is forced open and portals into the case root. */
  children: (context: OverlayCaseContext) => ReactNode;
  id: string;
  /** Trigger label; defaults to `Open <variant> <component>` derived from the id. */
  label?: string;
  /**
   * `own` (default): a Button next to the overlay opens it.
   * `slot`: the caller places `context.trigger` inside its own Radix `*Trigger asChild` (popover, menu).
   */
  trigger?: 'own' | 'slot';
}

const NOOP = () => {};

function labelFromId(id: string) {
  const [component = '', ...rest] = id.split('-');
  return `Open ${[...rest, component.toLowerCase()].join(' ')}`;
}

/**
 * An overlay specimen with two modes.
 * - Isolation (`/design-system?ds-case=<id>`): the real component is forced open and portals into the case
 *   root, so the harness measures and drives it like the reference markup.
 * - Page: a real trigger opens the same component as a normal overlay (controlled `open`, portal to body;
 *   Escape, overlay click, the close button and Cancel close it, and focus returns to the trigger).
 */
export function OverlayCase({ children, id, label, trigger = 'own' }: OverlayCaseProps) {
  const isolated = useIsolatedCase() === id;
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const anchor = useCallback((node: HTMLElement | null) => {
    setContainer(node?.closest<HTMLElement>('[data-case]') ?? null);
  }, []);

  if (isolated) {
    return (
      <DsCase id={id}>
        <span aria-hidden className="block size-0" ref={anchor} />
        {container
          ? children({
              container,
              interactive: false,
              onOpenChange: NOOP,
              open: true,
              trigger: null,
            })
          : null}
      </DsCase>
    );
  }

  const button = (
    <Button
      onClick={trigger === 'own' ? () => setOpen(true) : undefined}
      size="md"
      variant="secondary"
    >
      {label ?? labelFromId(id)}
    </Button>
  );

  return (
    <DsCase id={id}>
      {trigger === 'own' ? button : null}
      {children({
        container: undefined,
        interactive: true,
        onOpenChange: setOpen,
        open,
        trigger: trigger === 'slot' ? button : null,
      })}
    </DsCase>
  );
}
