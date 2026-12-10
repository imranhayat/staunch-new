import { Children, isValidElement, type ReactNode } from 'react';

import { focusNeighbor } from '@/shared/lib/focus';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { XIcon } from '@/shared/ui/icons';

import { AlertIcon } from './alert-icons';
import {
  actionClass,
  closeClass,
  contentClass,
  descriptionClass,
  iconClass,
  titleClass,
} from './constants';
import type {
  AlertActionProps,
  AlertCloseProps,
  AlertDescriptionProps,
  AlertProps,
  AlertTitleProps,
} from './types';
import { getRootClassName, isElementOfType, resolveTone } from './utils';

export function AlertTitle({ className, ...props }: AlertTitleProps) {
  return <p className={cn(titleClass, className)} data-slot="alert-title" {...props} />;
}

export function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return <p className={cn(descriptionClass, className)} data-slot="alert-description" {...props} />;
}

export function AlertAction({ className, ...props }: AlertActionProps) {
  return <div className={cn(actionClass, className)} data-slot="alert-action" {...props} />;
}

export function AlertClose({
  'aria-label': ariaLabel = 'Close',
  className,
  onClick,
  ...props
}: AlertCloseProps) {
  return (
    <Button
      aria-label={ariaLabel}
      className={cn(closeClass, className)}
      data-slot="alert-close"
      onClick={(event) => {
        const alert = event.currentTarget.closest('[data-slot="alert"]');
        if (alert instanceof HTMLElement) {
          focusNeighbor(alert);
        }
        onClick?.(event);
      }}
      size="icon-sm"
      variant="ghost"
      {...props}
    >
      <XIcon />
    </Button>
  );
}

/** A legacy `<AlertAction><AlertClose /></AlertAction>` keeps its close button at the end of the row. */
function splitAction(action: ReactNode) {
  if (!isElementOfType<AlertActionProps>(action, AlertAction)) {
    return { action, close: [] as ReactNode[] };
  }
  const parts = Children.toArray(action.props.children);
  const close = parts.filter((part) => isElementOfType(part, AlertClose));
  const rest = parts.filter((part) => !isElementOfType(part, AlertClose));
  return {
    action: rest.length > 0 ? <AlertAction {...action.props}>{rest}</AlertAction> : null,
    close,
  };
}

export function Alert({ children, className, icon, variant = 'info', ...props }: AlertProps) {
  const tone = resolveTone(variant);
  const nodes = Children.toArray(children);
  const title = nodes.find((child) => isElementOfType(child, AlertTitle));
  const description = nodes.find((child) => isElementOfType(child, AlertDescription));
  const { action, close: nestedClose } = splitAction(
    nodes.find((child) => isElementOfType(child, AlertAction)),
  );
  const close = [...nodes.filter((child) => isElementOfType(child, AlertClose)), ...nestedClose];
  const rest = nodes.filter(
    (child) =>
      !isElementOfType(child, AlertTitle) &&
      !isElementOfType(child, AlertDescription) &&
      !isElementOfType(child, AlertAction) &&
      !isElementOfType(child, AlertClose),
  );

  return (
    <div
      className={getRootClassName(tone, className)}
      data-slot="alert"
      data-tone={tone}
      data-variant={variant}
      role="status"
      {...props}
    >
      {resolveIcon(icon, rest, variant)}
      <div className={contentClass} data-slot="alert-content">
        {title}
        {description}
        {action}
      </div>
      {close}
    </div>
  );
}

function resolveIcon(
  icon: ReactNode | null | undefined,
  rest: ReactNode[],
  variant: AlertProps['variant'],
) {
  if (icon === null) return null;
  const custom = icon !== undefined ? icon : rest.length > 0 ? rest : undefined;
  if (custom === undefined) return <AlertIcon variant={variant ?? 'info'} />;
  return (
    <span className={cn('shrink-0', iconClass)} data-slot="alert-icon">
      {isValidElement(custom) ? custom : <>{custom}</>}
    </span>
  );
}
