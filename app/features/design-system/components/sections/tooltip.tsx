import type { ComponentProps, ReactNode } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { useIsolatedCase } from '@/features/design-system/dsCaseStore';
import { Button } from '@/shared/ui/button';
import { CopyIcon } from '@/shared/ui/icons';
import { Tooltip, TooltipKey, TooltipProvider, type TooltipSide } from '@/shared/ui/tooltip';

const LONG =
  'Cases with a filed complaint stay visible here until the statute of limitations passes';

function Stage({ children }: { children: ReactNode }) {
  return <div className="px-50 py-18">{children}</div>;
}

function IconTrigger(props: Omit<ComponentProps<typeof Button>, 'children'>) {
  return (
    <Button aria-label="Duplicate" size="icon-md" variant="secondary" {...props}>
      <CopyIcon />
    </Button>
  );
}

/**
 * A specimen that mirrors an "open" case. Only in isolation (`?ds-case=<id>`, the compare harness) is the
 * tooltip forced open; on the page it opens on hover and keyboard focus like the real one.
 */
function useForcedOpen(id: string) {
  return useIsolatedCase() === id ? true : undefined;
}

function OpenCase({
  id,
  keyHint,
  side,
  text = 'Duplicate',
}: {
  id: string;
  keyHint?: string;
  side?: TooltipSide;
  text?: string;
}) {
  const open = useForcedOpen(id);

  return (
    <DsCase id={id}>
      <Stage>
        <Tooltip
          content={
            keyHint ? (
              <>
                {text}
                <TooltipKey>{keyHint}</TooltipKey>
              </>
            ) : (
              text
            )
          }
          open={open}
          side={side}
          sideOffset={8}
        >
          <IconTrigger />
        </Tooltip>
      </Stage>
    </DsCase>
  );
}

function ButtonOpenCase() {
  const id = 'Tooltip-top-button-open';
  const open = useForcedOpen(id);

  return (
    <DsCase id={id}>
      <Stage>
        <Tooltip content="Download as PDF" open={open} sideOffset={8}>
          <Button size="md" variant="secondary">
            Export report
          </Button>
        </Tooltip>
      </Stage>
    </DsCase>
  );
}

export function TooltipSection() {
  return (
    <ComponentSection
      description="Short label for an icon or truncated text: one dark pill on bg-inverse with fg-inverse and a diamond arrow. Shows on hover and keyboard focus, wraps at 240px, never carries essential or interactive content."
      id="tooltip"
      title="Tooltip"
    >
      <TooltipProvider delayDuration={0}>
        <Example contentClassName="flex flex-col items-start" title="Placement">
          <OpenCase id="Tooltip-top-open" />
          <OpenCase id="Tooltip-bottom-open" side="bottom" />
          <OpenCase id="Tooltip-left-open" side="left" />
          <OpenCase id="Tooltip-right-open" side="right" />
        </Example>

        <Example
          contentClassName="flex flex-col items-start"
          description="Hover or focus the trigger to show the label."
          title="On hover and focus"
        >
          <DsCase id="Tooltip-top-hover">
            <Stage>
              <Tooltip content="Duplicate" sideOffset={8}>
                <IconTrigger />
              </Tooltip>
            </Stage>
          </DsCase>
        </Example>

        <Example
          contentClassName="flex flex-col items-start"
          description="Hover or focus a trigger to show its label."
          title="Shortcut, wrapping and button trigger"
        >
          <OpenCase id="Tooltip-top-key-open" keyHint="⌘D" />
          <OpenCase id="Tooltip-bottom-key-open" keyHint="⌘D" side="bottom" />
          <OpenCase id="Tooltip-top-wrap-open" text={LONG} />
          <OpenCase id="Tooltip-right-wrap-open" side="right" text={LONG} />
          <ButtonOpenCase />
        </Example>
      </TooltipProvider>
    </ComponentSection>
  );
}
