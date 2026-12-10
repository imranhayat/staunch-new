import type { ReactNode } from 'react';

import { Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import { CircleCheckIcon, FileTextIcon, ShareIcon, TrashIcon } from '@/shared/ui/icons';
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetHeaderText,
  SheetMedia,
  type SheetSize,
  SheetTitle,
  SheetTrigger,
} from '@/shared/ui/sheet';

import { OverlayCase, type OverlayCaseContext } from './overlay-case';

interface SheetSpec {
  body: string;
  closeRail?: boolean;
  rail?: boolean;
  side?: 'left' | 'right';
  description: string;
  icon?: ReactNode;
  id: string;
  primary: string;
  size?: SheetSize;
  title: string;
  tone?: 'success' | 'danger';
}

const SPECS: SheetSpec[] = [
  {
    id: 'Sheet-default',
    title: 'Case details',
    description: 'Review and edit the case.',
    body: 'Everything about this case in one side panel.',
    primary: 'Save changes',
  },
  {
    id: 'Sheet-icon',
    title: 'Case details',
    description: 'Review and edit the case.',
    icon: <FileTextIcon />,
    body: 'Everything about this case in one side panel.',
    primary: 'Save changes',
  },
  {
    id: 'Sheet-icon-danger',
    title: 'Delete case',
    description: 'This cannot be undone.',
    icon: <TrashIcon />,
    body: 'Removing the case removes every filing in it.',
    primary: 'Delete case',
    tone: 'danger',
  },
  {
    id: 'Sheet-icon-success',
    title: 'Case filed',
    description: 'The complaint was filed today.',
    icon: <CircleCheckIcon />,
    body: 'Both parties are notified by email.',
    primary: 'Done',
    tone: 'success',
  },
  {
    id: 'Sheet-lg',
    title: 'Case details',
    description: 'Review and edit the case.',
    body: 'A wider panel for longer forms.',
    primary: 'Save changes',
    size: 'lg',
  },
  {
    id: 'Sheet-xl',
    title: 'Compare filings',
    description: 'Two columns side by side.',
    body: 'The extra-large panel fits two columns.',
    primary: 'Save changes',
    size: 'xl',
  },
  {
    id: 'Sheet-close-rail',
    title: 'Case details',
    description: 'Review and edit the case.',
    body: 'The close button floats outside the panel, on the side facing the page.',
    primary: 'Save changes',
    closeRail: true,
    size: 'w520',
  },
  {
    id: 'Sheet-close-rail-actions',
    title: 'Case details',
    description: 'Review and edit the case.',
    body: 'The rail can hold more buttons under the close button.',
    primary: 'Save changes',
    closeRail: true,
    rail: true,
    size: 'w520',
  },
  {
    id: 'Sheet-close-rail-left',
    title: 'Filters',
    description: 'Narrow the list.',
    body: 'A left sheet puts the rail on its right.',
    primary: 'Apply',
    closeRail: true,
    side: 'left',
  },
];

function OpenSheet({
  context: { container, interactive, onOpenChange, open, trigger },
  spec,
}: {
  context: OverlayCaseContext;
  spec: SheetSpec;
}) {
  const close = () => onOpenChange(false);

  return (
    <Sheet modal onOpenChange={onOpenChange} open={open}>
      {trigger ? <SheetTrigger asChild>{trigger}</SheetTrigger> : null}
      <SheetContent
        closeRail={spec.closeRail}
        container={container}
        railActions={
          spec.rail ? (
            <Button
              aria-label="Share case"
              className="rounded-full"
              size="icon-md"
              variant="secondary"
            >
              <ShareIcon />
            </Button>
          ) : undefined
        }
        side={spec.side}
        onOpenAutoFocus={interactive ? undefined : (event) => event.preventDefault()}
        size={spec.size}
      >
        <SheetHeader>
          {spec.icon ? <SheetMedia tone={spec.tone}>{spec.icon}</SheetMedia> : null}
          <SheetHeaderText>
            <SheetTitle>{spec.title}</SheetTitle>
            <SheetDescription>{spec.description}</SheetDescription>
          </SheetHeaderText>
        </SheetHeader>
        <SheetBody>
          <p className="m-0">{spec.body}</p>
        </SheetBody>
        <SheetFooter className="flex-row justify-end max-sm:*:data-[slot=button]:flex-1">
          <Button onClick={close} size="md" variant="secondary">
            Cancel
          </Button>
          <Button onClick={close} size="md">
            {spec.primary}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export function SheetCases() {
  return (
    <Example
      contentClassName="flex flex-wrap items-start gap-4"
      description="The side panel floats 16px in from every edge; sizes 420, 560 and 960, plus the design file widths 520, 800 and 1120. closeRail draws the close button on a rail outside the panel (optionally with more buttons). Each trigger opens the real sheet as an overlay; the compare harness holds it open in isolation."
      title="Sheet cases"
    >
      {SPECS.map((spec) => (
        <OverlayCase id={spec.id} key={spec.id} trigger="slot">
          {(context) => <OpenSheet context={context} spec={spec} />}
        </OverlayCase>
      ))}
    </Example>
  );
}
