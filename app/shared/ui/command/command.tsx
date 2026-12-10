import { Command as CommandPrimitive } from 'cmdk';
import type { ComponentProps } from 'react';

import { scrollbarClass } from '@/shared/lib/scrollbar';
import { cn } from '@/shared/lib/utils';
import type { DialogProps } from '@/shared/ui/dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { SearchIcon } from '@/shared/ui/icons';
import { popupRowClass, popupRowIconClass, popupSurfaceClass } from '@/shared/ui/popover/constants';

function Command({ className, ...props }: ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      className={cn('flex size-full flex-col overflow-hidden', popupSurfaceClass, className)}
      data-slot="command"
      {...props}
    />
  );
}

function CommandDialog({
  title = 'Command Palette',
  description = 'Search for a command to run...',
  children,
  className,
  showCloseButton = false,
  ...props
}: DialogProps & {
  title?: string;
  description?: string;
  className?: string;
  showCloseButton?: boolean;
}) {
  return (
    <Dialog {...props}>
      <DialogContent
        className={cn('overflow-hidden p-0', className)}
        showCloseButton={showCloseButton}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}

function CommandInput({
  className,
  wrapperClassName,
  placeholder,
  'aria-label': ariaLabel,
  ...props
}: ComponentProps<typeof CommandPrimitive.Input> & {
  wrapperClassName?: string;
}) {
  return (
    <div
      className={cn('flex items-center gap-2 border-b border-subtle px-3', wrapperClassName)}
      data-slot="command-input-wrapper"
    >
      <SearchIcon className="size-icon-sm shrink-0 text-fg-secondary" />
      <CommandPrimitive.Input
        aria-label={ariaLabel ?? placeholder ?? 'Search'}
        className={cn(
          'flex h-control-md w-full rounded-xs bg-transparent text-body-base text-fg-default outline-none placeholder:text-fg-secondary disabled:cursor-not-allowed disabled:text-fg-muted',
          className,
        )}
        data-slot="command-input"
        placeholder={placeholder}
        {...props}
      />
    </div>
  );
}

function CommandList({ className, ...props }: ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      className={cn(
        'max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none',
        scrollbarClass,
        className,
      )}
      data-slot="command-list"
      {...props}
    />
  );
}

function CommandEmpty({ className, ...props }: ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      className={cn('py-6 text-center text-body-sm text-fg-secondary', className)}
      data-slot="command-empty"
      {...props}
    />
  );
}

function CommandGroup({ className, ...props }: ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      className={cn(
        'overflow-hidden p-1 text-fg-default',
        '**:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:pt-2 **:[[cmdk-group-heading]]:pb-1 **:[[cmdk-group-heading]]:text-overline **:[[cmdk-group-heading]]:font-semibold **:[[cmdk-group-heading]]:text-fg-secondary',
        className,
      )}
      data-slot="command-group"
      {...props}
    />
  );
}

function CommandSeparator({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      className={cn('-mx-1 my-1 h-px bg-(color:--border-subtle)', className)}
      data-slot="command-separator"
      {...props}
    />
  );
}

function CommandItem({
  className,
  children,
  ...props
}: ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      className={cn(
        'group/command-item relative flex cursor-default items-center outline-hidden select-none',
        popupRowClass,
        popupRowIconClass,
        'data-[selected=true]:[background-image:linear-gradient(var(--state-hover),var(--state-hover))]',
        'data-[disabled=true]:pointer-events-none data-[disabled=true]:text-fg-muted data-[disabled=true]:[&_svg]:text-fg-muted',
        '[&_svg]:pointer-events-none',
        className,
      )}
      data-slot="command-item"
      {...props}
    >
      {children}
    </CommandPrimitive.Item>
  );
}

function CommandShortcut({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'ms-auto text-body-sm text-fg-secondary group-data-[selected=true]/command-item:text-fg-default',
        className,
      )}
      data-slot="command-shortcut"
      {...props}
    />
  );
}

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
};
