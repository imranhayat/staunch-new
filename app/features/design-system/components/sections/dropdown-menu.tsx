import type { ReactNode } from 'react';

import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';
import {
  CopyIcon,
  EllipsisIcon,
  EyeIcon,
  PencilIcon,
  ShareIcon,
  SquarePenIcon,
  TrashIcon,
} from '@/shared/ui/icons';

import { OverlayCase, type OverlayCaseContext } from './overlay-case';

/**
 * Isolation: holds an open menu at the case origin (a zero-size trigger, content flush under its corner).
 * Page: the real trigger button opens a normal menu.
 */
function OpenMenu({
  children,
  context: { container, interactive, onOpenChange, open, trigger },
}: {
  children: ReactNode;
  context: OverlayCaseContext;
}) {
  return (
    <DropdownMenu modal={false} onOpenChange={onOpenChange} open={open}>
      <DropdownMenuTrigger asChild>
        {interactive ? trigger : <span aria-hidden className="block size-0" />}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        container={container}
        side="bottom"
        sideOffset={interactive ? 4 : 0}
      >
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MenuCases() {
  return (
    <Example
      contentClassName="flex flex-wrap items-start gap-4"
      description="Each trigger opens the real menu; the compare harness holds it open in isolation."
      title="Menu cases"
    >
      <OverlayCase id="Menu-basic" trigger="slot">
        {(context) => (
          <OpenMenu context={context}>
            <DropdownMenuLabel>Project</DropdownMenuLabel>
            <DropdownMenuItem>
              <PencilIcon />
              Rename
              <DropdownMenuShortcut>R</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CopyIcon />
              Duplicate
              <DropdownMenuShortcut>D</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ShareIcon />
              Share
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <TrashIcon />
              Delete project
            </DropdownMenuItem>
          </OpenMenu>
        )}
      </OverlayCase>
      <OverlayCase id="Menu-checkbox" trigger="slot">
        {(context) => (
          <OpenMenu context={context}>
            <DropdownMenuLabel>View</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked>Show archived</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={false}>Show completed</DropdownMenuCheckboxItem>
          </OpenMenu>
        )}
      </OverlayCase>
      <OverlayCase id="Menu-disabled" trigger="slot">
        {(context) => (
          <OpenMenu context={context}>
            <DropdownMenuItem>
              <PencilIcon />
              Rename
              <DropdownMenuShortcut>R</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem disabled>
              <CopyIcon />
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem aria-disabled disabled>
              <ShareIcon />
              Share
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive">
              <TrashIcon />
              Delete project
            </DropdownMenuItem>
          </OpenMenu>
        )}
      </OverlayCase>
      <OverlayCase id="Menu-row-actions" trigger="slot">
        {(context) => (
          <OpenMenu context={context}>
            <DropdownMenuItem>
              <EyeIcon />
              View details
            </DropdownMenuItem>
            <DropdownMenuItem>
              <PencilIcon />
              Edit patient
            </DropdownMenuItem>
          </OpenMenu>
        )}
      </OverlayCase>
      <OverlayCase id="Menu-plain" trigger="slot">
        {(context) => (
          <OpenMenu context={context}>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </OpenMenu>
        )}
      </OverlayCase>
    </Example>
  );
}

export function DropdownMenuDemo() {
  return (
    <ComponentSection
      description="Action menu triggered from a button. Use this for more options, not the form Dropdown."
      id="dropdown-menu"
      title="Dropdown Menu"
    >
      <Example
        description="Icon trigger with default and destructive actions."
        title="More options"
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button aria-label="More options" size="icon-md" variant="outline">
              <EllipsisIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <SquarePenIcon />
              Edit details
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <TrashIcon />
              Deactivate
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Example>
      <MenuCases />
    </ComponentSection>
  );
}
