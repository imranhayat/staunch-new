import { type ReactNode, useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { ChevronLeftIcon, PlusIcon, SearchIcon, XIcon } from '@/shared/ui/icons';
import { Field, Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverFoot,
  PopoverHead,
  PopoverLabel,
  PopoverOption,
  PopoverSection as PopoverGroup,
  PopoverTrigger,
} from '@/shared/ui/popover';

import { OverlayCase, type OverlayCaseContext } from './overlay-case';

function Trigger() {
  return (
    <PopoverTrigger asChild>
      <Button leftIcon={<PlusIcon />} size="sm" variant="ghost">
        Assign provider
      </Button>
    </PopoverTrigger>
  );
}

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <Button aria-label="Close" onClick={onClick} size="icon-sm" variant="ghost">
      <XIcon />
    </Button>
  );
}

function SearchField({ defaultValue }: { defaultValue?: string }) {
  return (
    <Input
      aria-label="Search providers"
      className="mx-1 mb-1 w-auto"
      defaultValue={defaultValue}
      leftIcon={<SearchIcon />}
      placeholder="Search providers"
      size="sm"
      type="search"
    />
  );
}

/**
 * Isolation: held open under its trigger, inside the case root, as the case markup draws it. The content
 * goes into a holder that follows the trigger so the tab order is trigger first, like the case markup.
 * Page: the real trigger opens a normal popover, portaled to the body.
 */
function OpenPopover({
  children,
  context: { interactive, onOpenChange, open, trigger },
  label,
}: {
  children: ReactNode;
  context: OverlayCaseContext;
  label: string;
}) {
  const [holder, setHolder] = useState<HTMLElement | null>(null);

  if (interactive) {
    return (
      <Popover onOpenChange={onOpenChange} open={open}>
        <PopoverTrigger asChild>{trigger}</PopoverTrigger>
        <PopoverContent align="start" aria-label={label} side="bottom" sideOffset={8}>
          {children}
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <div className="relative inline-block min-h-155 min-w-90">
      <Popover open>
        <Trigger />
        <div className="contents" ref={setHolder} />
        {holder ? (
          <PopoverContent
            align="start"
            aria-label={label}
            container={holder}
            onOpenAutoFocus={(event) => event.preventDefault()}
            side="bottom"
            sideOffset={8}
          >
            {children}
          </PopoverContent>
        ) : null}
      </Popover>
    </div>
  );
}

function FootButtons({
  action,
  disabled,
  onClose,
}: {
  action: string;
  disabled?: boolean;
  onClose: () => void;
}) {
  return (
    <PopoverFoot>
      <Button onClick={onClose} size="sm" variant="secondary">
        Cancel
      </Button>
      <Button disabled={disabled} onClick={onClose} size="sm">
        {action}
      </Button>
    </PopoverFoot>
  );
}

export function PopoverSection() {
  return (
    <ComponentSection
      description="An anchored panel for a choice that needs more than a menu: search, grouped options, a no-results state and a short inline form. Shares the opaque pop-up look of menus and listboxes (radius 16 here); 320px wide, up to 360px."
      id="popover"
      title="Popover"
    >
      <Example title="Basic">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Open popover</Button>
          </PopoverTrigger>
          <PopoverContent>
            <p className="font-medium text-fg-default">Popover title</p>
            <p className="text-body-base text-fg-secondary">Short supporting copy.</p>
          </PopoverContent>
        </Popover>
      </Example>

      <Example
        contentClassName="flex flex-wrap items-start gap-4"
        description="Each trigger opens the real popover; the compare harness holds it open in isolation."
        title="States"
      >
        <OverlayCase id="Popover-list" trigger="slot">
          {(context) => (
            <OpenPopover context={context} label="Assign provider">
              <PopoverHead>
                Assign provider
                <CloseButton onClick={() => context.onOpenChange(false)} />
              </PopoverHead>
              <SearchField />
              <PopoverGroup>
                <PopoverLabel>My providers</PopoverLabel>
                <PopoverOption>Lone Star Pain Specialists</PopoverOption>
                <PopoverOption>Texas Spine Network</PopoverOption>
              </PopoverGroup>
              <PopoverGroup>
                <PopoverLabel>Directory</PopoverLabel>
                <PopoverOption>Gulf Coast Pain Care</PopoverOption>
                <PopoverOption>Bayou Orthopedics</PopoverOption>
              </PopoverGroup>
              <FootButtons action="Assign" disabled onClose={() => context.onOpenChange(false)} />
            </OpenPopover>
          )}
        </OverlayCase>
        <OverlayCase id="Popover-no-results" trigger="slot">
          {(context) => (
            <OpenPopover context={context} label="Assign provider">
              <PopoverHead>
                Assign provider
                <CloseButton onClick={() => context.onOpenChange(false)} />
              </PopoverHead>
              <SearchField defaultValue="Bayou Wellness" />
              <EmptyState
                size="md"
                subheading="They are not in your providers or the directories. Invite them to Staunch."
                title="No provider named “Bayou Wellness”"
              >
                <Button onClick={() => context.onOpenChange(false)} size="sm">
                  Invite provider
                </Button>
              </EmptyState>
            </OpenPopover>
          )}
        </OverlayCase>
        <OverlayCase id="Popover-form" trigger="slot">
          {(context) => (
            <OpenPopover context={context} label="Invite a provider">
              <PopoverHead>
                <span className="flex items-center gap-1">
                  <Button aria-label="Back" size="icon-sm" variant="ghost">
                    <ChevronLeftIcon />
                  </Button>
                  Invite a provider
                </span>
                <CloseButton onClick={() => context.onOpenChange(false)} />
              </PopoverHead>
              <div className="flex flex-col gap-3 px-2 py-1">
                <Field>
                  <Label htmlFor="pv1">Name</Label>
                  <Input defaultValue="Bayou Wellness" id="pv1" size="sm" type="text" />
                </Field>
                <Field>
                  <Label htmlFor="pv2">Email</Label>
                  <Input id="pv2" placeholder="name@example.com" size="sm" type="email" />
                </Field>
              </div>
              <FootButtons action="Send invite" onClose={() => context.onOpenChange(false)} />
            </OpenPopover>
          )}
        </OverlayCase>
        <DsCase id="Popover-trigger-closed">
          <div className="min-h-155 min-w-90">
            <Popover>
              <Trigger />
            </Popover>
          </div>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
