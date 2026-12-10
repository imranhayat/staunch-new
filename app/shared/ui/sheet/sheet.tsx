import { Dialog as SheetPrimitive } from 'radix-ui';
import { type ComponentProps, type ReactNode, useCallback, useRef } from 'react';

import { deferEscape, pushOverlay } from '@/shared/lib/overlay-stack';
import { scrollbarClass } from '@/shared/lib/scrollbar';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { XIcon } from '@/shared/ui/icons';

import {
  closeButtonClass,
  closeRailButtonClass,
  closeRailClass,
  closeRailSideClass,
  contentClass,
  contentSideClass,
  contentSizeClass,
  headerClass,
  overlayClass,
} from './constants';
import type { SheetSize } from './types';

function Sheet({ ...props }: ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger({ ...props }: ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose({ ...props }: ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetPortal({ ...props }: ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay({ className, ...props }: ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      className={cn(overlayClass, className)}
      data-slot="sheet-overlay"
      {...props}
    />
  );
}

function SheetContent({
  children,
  className,
  closeRail = false,
  container,
  railActions,
  showCloseButton = true,
  onEscapeKeyDown,
  ref,
  side = 'right',
  size = 'md',
  ...props
}: ComponentProps<typeof SheetPrimitive.Content> & {
  /**
   * Draws the close button on a rail outside the panel, on the side facing the page (left and right sheets
   * only; under 640px the button stays in the panel). The panel stops clipping so the rail can sit outside it.
   */
  closeRail?: boolean;
  /** Renders into this element instead of `document.body`. */
  container?: HTMLElement | null;
  /** `closeRail` only: more buttons on the rail, under the close button. */
  railActions?: ReactNode;
  showCloseButton?: boolean;
  side?: 'bottom' | 'left' | 'right' | 'top';
  /** Width: 420 (`md`), 560 (`lg`) or 960 (`xl`, two columns side by side). */
  size?: SheetSize;
}) {
  const overlayRef = useRef<ReturnType<typeof pushOverlay> | null>(null);
  const outsideRail = closeRail && showCloseButton && (side === 'left' || side === 'right');

  // The content node exists only while the sheet is open. Registering in the
  // shared stack lets a Dialog or Drawer opened above it own Escape.
  const registerRef = useCallback(
    (node: HTMLDivElement | null) => {
      overlayRef.current?.remove();
      overlayRef.current = node ? pushOverlay() : null;

      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref],
  );

  return (
    <SheetPortal container={container}>
      <SheetOverlay />
      <SheetPrimitive.Content
        className={cn(
          contentClass,
          contentSideClass[side],
          side === 'left' || side === 'right' ? contentSizeClass[size] : undefined,
          outsideRail && 'sm:overflow-visible',
          className,
        )}
        data-close={outsideRail ? 'outside' : undefined}
        data-side={side}
        data-slot="sheet-content"
        ref={registerRef}
        onEscapeKeyDown={(event) => {
          onEscapeKeyDown?.(event);

          if (!event.defaultPrevented && overlayRef.current && !overlayRef.current.isTop()) {
            deferEscape(event);
            event.preventDefault();
          }
        }}
        {...props}
      >
        {children}
        {showCloseButton ? (
          <SheetPrimitive.Close asChild data-slot="sheet-close">
            <Button
              className={cn(closeButtonClass, outsideRail && 'sm:hidden')}
              size="icon-sm"
              variant="ghost"
            >
              <XIcon />
              <span className="sr-only">Close</span>
            </Button>
          </SheetPrimitive.Close>
        ) : null}
        {outsideRail ? (
          <div
            className={cn(closeRailClass, closeRailSideClass[side === 'left' ? 'left' : 'right'])}
            data-slot="sheet-rail"
          >
            <SheetPrimitive.Close asChild data-slot="sheet-close">
              <Button className={closeRailButtonClass} size="icon-md" variant="secondary">
                <XIcon />
                <span className="sr-only">Close</span>
              </Button>
            </SheetPrimitive.Close>
            {railActions}
          </div>
        ) : null}
      </SheetPrimitive.Content>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn(headerClass, className)} data-slot="sheet-header" {...props} />;
}

/** Title and description next to an optional `SheetMedia`. */
function SheetHeaderText({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex min-w-0 flex-1 flex-col gap-1 pe-9', className)}
      data-slot="sheet-header-text"
      {...props}
    />
  );
}

function SheetBody({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'min-h-0 flex-1 overflow-auto px-6 py-4 [[data-slot=sheet-header]:not(:has([data-slot=sheet-description]))+&]:pt-3',
        scrollbarClass,
        className,
      )}
      data-slot="sheet-body"
      {...props}
    />
  );
}

function SheetFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'mt-auto flex flex-col gap-2 border-t border-subtle px-6 py-4 max-sm:px-4',
        className,
      )}
      data-slot="sheet-footer"
      {...props}
    />
  );
}

function SheetTitle({ className, ...props }: ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      className={cn('text-heading-sm font-semibold text-fg-default', className)}
      data-slot="sheet-title"
      {...props}
    />
  );
}

function SheetDescription({
  className,
  ...props
}: ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      className={cn('text-body-base font-regular text-fg-secondary', className)}
      data-slot="sheet-description"
      {...props}
    />
  );
}

export {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetHeaderText,
  SheetTitle,
  SheetTrigger,
};
