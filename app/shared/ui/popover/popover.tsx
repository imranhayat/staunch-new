import { Popover as PopoverPrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';

import { cn } from '@/shared/lib/utils';

import {
  popoverContentClass,
  popoverFootClass,
  popoverHeadClass,
  popoverLabelClass,
  popoverOptionClass,
  popoverSectionClass,
} from './constants';

function Popover({ ...props }: ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger({ ...props }: ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
  className,
  align = 'center',
  container,
  sideOffset = 4,
  ...props
}: ComponentProps<typeof PopoverPrimitive.Content> & {
  /** Renders the popover inside this element instead of `document.body`. */
  container?: ComponentProps<typeof PopoverPrimitive.Portal>['container'];
}) {
  return (
    <PopoverPrimitive.Portal container={container}>
      <PopoverPrimitive.Content
        align={align}
        className={cn(
          popoverContentClass,
          'origin-(--radix-popover-content-transform-origin)',
          className,
        )}
        data-slot="popover-content"
        sideOffset={sideOffset}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

function PopoverAnchor({ ...props }: ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

/** Title row with the close button at the end (`.popover-head`). */
function PopoverHead({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn(popoverHeadClass, className)} data-slot="popover-head" {...props} />;
}

function PopoverSection({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={cn(popoverSectionClass, className)} data-slot="popover-section" {...props} />
  );
}

function PopoverLabel({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn(popoverLabelClass, className)} data-slot="popover-label" {...props} />;
}

/** Cancel and the primary action, right-aligned (`.popover-foot`). */
function PopoverFoot({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn(popoverFootClass, className)} data-slot="popover-foot" {...props} />;
}

function PopoverOption({ className, type = 'button', ...props }: ComponentProps<'button'>) {
  return (
    <button
      className={cn(popoverOptionClass, className)}
      data-slot="popover-option"
      type={type}
      {...props}
    />
  );
}

function PopoverHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex flex-col gap-0.5 px-3 py-2 text-body-base', className)}
      data-slot="popover-header"
      {...props}
    />
  );
}

function PopoverTitle({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('text-label-base font-semibold text-fg-default', className)}
      data-slot="popover-title"
      {...props}
    />
  );
}

function PopoverDescription({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      className={cn('text-body-sm text-fg-secondary', className)}
      data-slot="popover-description"
      {...props}
    />
  );
}

export {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverFoot,
  PopoverHead,
  PopoverHeader,
  PopoverLabel,
  PopoverOption,
  PopoverSection,
  PopoverTitle,
  PopoverTrigger,
};
