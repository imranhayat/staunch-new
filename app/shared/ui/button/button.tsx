import {
  cloneElement,
  isValidElement,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';

import { cn } from '@/shared/lib/utils';

import { ButtonDone, ButtonDots, ButtonIcon } from './button-parts';
import { ButtonRollLabel } from './button-roll-label';
import { isSiteVariant, labelGrows } from './site-variants';
import type { ButtonProps } from './types';
import {
  getButtonClassName,
  isIconSize,
  resolveClassSize,
  resolveSize,
  resolveVariant,
} from './utils';

type ChildProps = {
  children?: ReactNode;
  className?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
};

/**
 * Staunch button. `leftIcon`, `rightIcon` and icon-only content always render, whatever the variant:
 * the Design System's "primary icon only in a page header" is a usage rule, not enforced here.
 * Defaults stay `variant="default"` and `size="xl"` (56px) for existing callers.
 */
export function Button({
  asChild = false,
  block = false,
  busy = false,
  children,
  className,
  disabled,
  done,
  doneOut = false,
  iconChip = false,
  leftIcon,
  rightIcon,
  size = 'xl',
  type = 'button',
  variant = 'default',
  ...props
}: ButtonProps) {
  const dsVariant = resolveVariant(variant);
  const iconOnly = isIconSize(size);
  const hasDone = done !== undefined && done !== null && done !== false;
  const classes = getButtonClassName({ block, busy, className, size, variant });
  const inert = Boolean(disabled) || busy;

  const rollsLabel = isSiteVariant(dsVariant) && !iconOnly;
  const grows = labelGrows(dsVariant, resolveClassSize(size));

  const renderContent = (rawLabel: ReactNode) => {
    if (busy) return <ButtonDots />;
    const label =
      rollsLabel && (typeof rawLabel === 'string' || typeof rawLabel === 'number') ? (
        <ButtonRollLabel grow={grows}>{rawLabel}</ButtonRollLabel>
      ) : (
        rawLabel
      );
    const content = iconOnly ? (
      <ButtonIcon>{label}</ButtonIcon>
    ) : (
      <>
        {leftIcon ? <ButtonIcon chip={iconChip}>{leftIcon}</ButtonIcon> : null}
        {label}
        {rightIcon ? <ButtonIcon>{rightIcon}</ButtonIcon> : null}
      </>
    );
    if (!hasDone) return content;
    // The success layer is absolutely positioned, so a hidden copy of it shares the button's grid
    // cell: the button grows to fit the done text instead of clipping it.
    return (
      <>
        <span className="inline-grid items-center justify-items-center" data-slot="button-body">
          <span className="col-start-1 row-start-1 inline-flex items-center gap-2">{content}</span>
          <span
            aria-hidden="true"
            className="invisible col-start-1 row-start-1 inline-flex items-center gap-2"
          >
            <span className="size-icon-sm" />
            {done}
          </span>
        </span>
        <ButtonDone out={doneOut}>{done}</ButtonDone>
      </>
    );
  };

  const dataAttributes = {
    ...(busy ? { 'aria-busy': true } : {}),
    'data-size': resolveSize(size),
    'data-slot': 'button',
    'data-state': busy ? 'busy' : undefined,
    'data-variant': dsVariant,
  };

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<ChildProps>;
    const { onClick, onKeyDown, ...rest } = props as ChildProps;

    return cloneElement(child, {
      ...rest,
      ...dataAttributes,
      'aria-disabled': inert || undefined,
      children: renderContent(child.props.children),
      className: cn(classes, disabled && 'pointer-events-none', child.props.className),
      onClick: (event: MouseEvent<HTMLElement>) => {
        if (inert) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
        child.props.onClick?.(event);
      },
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        if (inert && event.key === 'Enter') {
          event.preventDefault();
          return;
        }
        onKeyDown?.(event);
        child.props.onKeyDown?.(event);
      },
      tabIndex: disabled ? -1 : undefined,
    } as typeof child.props);
  }

  const { onClick, ...buttonProps } = props;

  return (
    <button
      {...dataAttributes}
      aria-disabled={busy || undefined}
      className={classes}
      disabled={disabled}
      onClick={busy ? undefined : onClick}
      type={type}
      {...buttonProps}
    >
      {renderContent(children)}
    </button>
  );
}
