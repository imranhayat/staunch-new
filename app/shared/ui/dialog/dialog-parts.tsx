import { useLayoutEffect } from 'react';

import { cn } from '@/shared/lib/utils';

import {
  bodyClass,
  descriptionClass,
  footerActionsClass,
  footerClass,
  footerDefaultClass,
  footerStickyClass,
  headerClass,
  headerTextClass,
  mediaClass,
  mediaToneClass,
  titleClass,
} from './constants';
import type {
  DialogBodyProps,
  DialogDescriptionProps,
  DialogFooterActionsProps,
  DialogFooterProps,
  DialogHeaderProps,
  DialogHeaderTextProps,
  DialogMediaProps,
  DialogTitleProps,
} from './types';
import { useOptionalDialogContext } from './use-dialog';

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
