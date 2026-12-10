import type { ReactNode } from 'react';

import { moveFocus } from '@/shared/lib/focus';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { XIcon } from '@/shared/ui/icons';

import { BannerIcon } from './banner-icons';
import { actionClass, iconClass, primaryCloseClass, textClass, titleClass } from './constants';
import type { BannerProps } from './types';
import { findBannerFocusTarget, getRootClassName, isTextAction, resolveTone } from './utils';

export function Banner({
  action,
  className,
  description,
  icon,
  onAction,
  onClose,
  title,
  variant = 'info',
  ...props
}: BannerProps) {
  const tone = resolveTone(variant);
  const showActions = action != null || onClose != null;
  const hasDescription = description != null && description !== '';

  return (
    <div
      className={getRootClassName(tone, className)}
      data-slot="banner"
      data-tone={tone}
      data-variant={variant}
      role="status"
      {...props}
    >
      {renderIcon(icon, variant)}
      <div className={textClass} data-slot="banner-text">
        {title != null && title !== '' ? (
          <span className={titleClass} data-slot="banner-title">
            {title}
          </span>
        ) : null}
        {hasDescription ? <span data-slot="banner-description">{description}</span> : null}
      </div>
      {showActions ? (
        <div className={actionClass} data-slot="banner-action">
          {renderAction(action, onAction)}
          {onClose ? (
            <Button
              aria-label="Close"
              className={cn(tone === 'primary' && primaryCloseClass)}
              data-slot="banner-close"
              onClick={(event) => {
                const banner = event.currentTarget.closest('[data-slot="banner"]');
                if (banner instanceof HTMLElement) {
                  moveFocus(findBannerFocusTarget(banner));
                }
                onClose();
              }}
              size="icon-sm"
              variant="ghost"
            >
              <XIcon />
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function renderAction(action: ReactNode, onAction?: () => void) {
  if (action == null) {
    return null;
  }

  if (isTextAction(action)) {
    return (
      <Button onClick={onAction} size="sm" variant="secondary">
        {action}
      </Button>
    );
  }

  return action;
}

function renderIcon(icon: ReactNode | null | undefined, variant: BannerProps['variant']) {
  if (icon === null) {
    return null;
  }

  if (icon !== undefined) {
    return (
      <span className={cn('shrink-0', iconClass)} data-slot="banner-icon">
        {icon}
      </span>
    );
  }

  return <BannerIcon variant={variant ?? 'info'} />;
}
