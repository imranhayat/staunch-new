import {
  cloneElement,
  isValidElement,
  type MouseEvent,
  type ReactElement,
  useLayoutEffect,
  useRef,
} from 'react';
import { createPortal } from 'react-dom';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { XIcon } from '@/shared/ui/icons';
import { usePresence } from '@/shared/ui/motion';

import {
  bodyClass,
  closeButtonClass,
  contentClass,
  contentSizeClass,
  descriptionClass,
  dialogRadiusClass,
  footerActionsClass,
  footerClass,
  footerDefaultClass,
  footerStickyClass,
  headerClass,
  headerTextClass,
  mediaClass,
  mediaToneClass,
  overlayClass,
  portalClass,
  titleClass,
} from './constants';
import type {
  DialogBodyProps,
  DialogCloseProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogFooterActionsProps,
  DialogFooterProps,
  DialogHeaderProps,
  DialogHeaderTextProps,
  DialogMediaProps,
  DialogProps,
  DialogTitleProps,
  DialogTriggerProps,
} from './types';
import {
  composeEventHandlers,
  DialogContext,
  useDialog,
  useDialogContext,
  useDialogLock,
  useMounted,
  useOptionalDialogContext,
} from './use-dialog';

/** Compound dialog slots share overlay state and layout, so they stay in one file. */

export function Dialog({ children, defaultOpen, onOpenChange, open }: DialogProps) {
  const context = useDialog({ defaultOpen, onOpenChange, open });

  return <DialogContext.Provider value={context}>{children}</DialogContext.Provider>;
}

export function DialogTrigger({
  asChild = false,
  children,
  onClick,
  ...props
}: DialogTriggerProps) {
  const { onOpenChange, open } = useDialogContext();

  function handleClick() {
    onOpenChange(true);
  }

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{
      className?: string;
      onClick?: (event: MouseEvent<HTMLElement>) => void;
    }>;

    return cloneElement(child, {
      ...props,
      'aria-expanded': open,
      'aria-haspopup': 'dialog',
      'data-slot': 'dialog-trigger',
      ...child.props,
      className: cn(props.className, child.props.className) || undefined,
      onClick: composeEventHandlers(child.props.onClick, handleClick),
    } as typeof child.props);
  }

  return (
    <button
      aria-expanded={open}
      aria-haspopup="dialog"
      data-slot="dialog-trigger"
      onClick={composeEventHandlers(onClick, handleClick)}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}

export function DialogClose({ asChild = false, children, onClick, ...props }: DialogCloseProps) {
  const { onOpenChange } = useDialogContext();

  function handleClick() {
    onOpenChange(false);
  }

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{
      className?: string;
      onClick?: (event: MouseEvent<HTMLElement>) => void;
    }>;

    return cloneElement(child, {
      ...props,
      'data-ui': 'dialog-close',
      ...child.props,
      className: cn(props.className, child.props.className) || undefined,
      onClick: composeEventHandlers(child.props.onClick, handleClick),
    } as typeof child.props);
  }

  return (
    <button
      data-slot="dialog-close"
      data-ui="dialog-close"
      onClick={composeEventHandlers(onClick, handleClick)}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}

export function DialogContent({
  children,
  className,
  closeDisabled = false,
  closeOnEscape = true,
  closeOnOutsideClick = true,
  container,
  showCloseButton = true,
  size = 'md',
  type = 'plain',
  variant = 'dialog',
  ...props
}: DialogContentProps) {
  const { descriptionId, hasDescription, onOpenChange, open, titleId } = useDialogContext();
  const contentRef = useRef<HTMLDivElement>(null);
  const mounted = useMounted();

  const { present, state } = usePresence(open);

  const canDismiss = !closeDisabled;

  // The lock stays on while the exit plays; keys stop answering as soon as `open` is false.
  useDialogLock(
    mounted && present,
    closeOnEscape && canDismiss && open,
    onOpenChange,
    contentRef,
    open,
  );

  if (!mounted || !present) {
    return null;
  }

  return createPortal(
    <div
      className={portalClass}
      data-slot="dialog-portal"
      data-state={state}
      data-variant={variant}
      inert={!open}
    >
      <div
        aria-hidden
        className={overlayClass}
        data-slot="dialog-overlay"
        onClick={closeOnOutsideClick && canDismiss && open ? () => onOpenChange(false) : undefined}
      />
      <div
        {...props}
        aria-describedby={hasDescription ? descriptionId : undefined}
        aria-labelledby={titleId}
        aria-modal="true"
        className={cn(contentClass, dialogRadiusClass, contentSizeClass[size], className)}
        data-size={size}
        data-slot="dialog-content"
        data-state={state}
        data-type={type}
        data-variant={variant}
        ref={contentRef}
        role="dialog"
        tabIndex={-1}
      >
        {showCloseButton ? (
          <DialogClose asChild>
            <Button
              aria-label="Close"
              className={closeButtonClass}
              disabled={closeDisabled}
              size="icon-sm"
              variant="ghost"
            >
              <XIcon />
            </Button>
          </DialogClose>
        ) : null}
        {children}
      </div>
    </div>,
    container ?? document.body,
  );
}

export function DialogHeader({ children, className, ...props }: DialogHeaderProps) {
  return (
    <div {...props} className={cn(headerClass, className)} data-slot="dialog-header">
      {children}
    </div>
  );
}

export function DialogHeaderText({ children, className, ...props }: DialogHeaderTextProps) {
  return (
    <div {...props} className={cn(headerTextClass, className)} data-slot="dialog-header-text">
      {children}
    </div>
  );
}

export function DialogTitle({ children, className, ...props }: DialogTitleProps) {
  const context = useOptionalDialogContext();

  return (
    <h2
      {...props}
      className={cn(titleClass, className)}
      data-slot="dialog-title"
      id={context?.titleId ?? props.id}
    >
      {children}
    </h2>
  );
}

export function DialogDescription({ children, className, ...props }: DialogDescriptionProps) {
  const context = useOptionalDialogContext();
  const registerDescription = context?.registerDescription;

  useLayoutEffect(() => registerDescription?.(), [registerDescription]);

  return (
    <p
      {...props}
      className={cn(descriptionClass, className)}
      data-slot="dialog-description"
      id={context?.descriptionId ?? props.id}
    >
      {children}
    </p>
  );
}

/** Icon tile (`panel-icon`): 40px muted square, a 48px lit tile in a dialog header. `tone` colours it. */
export function DialogMedia({
  children,
  className,
  tone,
  variant = 'icon',
  ...props
}: DialogMediaProps) {
  return (
    <div
      {...props}
      className={cn(
        mediaClass[variant],
        variant === 'icon' && tone ? mediaToneClass[tone] : undefined,
        className,
      )}
      data-slot="dialog-media"
      data-tone={variant === 'icon' ? tone : undefined}
      data-variant={variant}
    >
      {children}
    </div>
  );
}

export function DialogBody({ children, className, ...props }: DialogBodyProps) {
  return (
    <div {...props} className={cn(bodyClass, className)} data-slot="dialog-body">
      {children}
    </div>
  );
}

export function DialogFooter({ children, className, sticky = false, ...props }: DialogFooterProps) {
  return (
    <div
      {...props}
      className={cn(footerClass, sticky ? footerStickyClass : footerDefaultClass, className)}
      data-slot="dialog-footer"
      data-sticky={sticky || undefined}
    >
      {children}
    </div>
  );
}

export function DialogFooterActions({ children, className, ...props }: DialogFooterActionsProps) {
  return (
    <div {...props} className={cn(footerActionsClass, className)} data-slot="dialog-footer-actions">
      {children}
    </div>
  );
}
