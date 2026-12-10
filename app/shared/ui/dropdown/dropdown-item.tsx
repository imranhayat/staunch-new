import type { MouseEvent } from 'react';

import { Checkbox } from '@/shared/ui/checkbox';
import { CheckIcon } from '@/shared/ui/icons';
import { Radio } from '@/shared/ui/radio';

import { itemDescClass, itemTextClass } from './constants';
import { useDropdownContext } from './dropdown-context';
import type { DropdownItemProps } from './types';
import {
  getItemCheckClassName,
  getItemClassName,
  getNodeText,
  getOptionId,
  isItemSelected,
} from './utils';

export function DropdownItem({
  children,
  className,
  disabled,
  interaction = 'default',
  leftIcon,
  rightIcon,
  size,
  supportingText,
  value,
}: DropdownItemProps) {
  const context = useDropdownContext();
  const live = context !== null;
  const itemSize = size ?? context?.itemSize ?? 'lg';
  const indicator = context?.indicator ?? 'check';
  const selected = live && isItemSelected(value, context);
  const highlighted = Boolean(live && value && context?.highlightedValue === value);
  const optionId = context && value ? getOptionId(context.listId, value) : undefined;
  const radio =
    indicator === 'radio' ? (
      <span
        aria-hidden
        className="pointer-events-none flex size-icon-md shrink-0 items-center justify-center overflow-hidden leading-none"
      >
        <Radio checked={selected} embedded tabIndex={-1} />
      </span>
    ) : null;
  const checkbox =
    indicator === 'checkbox' ? (
      <span
        aria-hidden
        className="pointer-events-none flex size-icon-md shrink-0 items-center justify-center overflow-hidden leading-none [&_svg]:text-fg-on-primary!"
      >
        <Checkbox checked={selected} embedded tabIndex={-1} />
      </span>
    ) : null;
  const resolvedLeft =
    indicator === 'checkbox' ? (
      <>
        {checkbox}
        {leftIcon}
      </>
    ) : (
      (leftIcon ?? radio)
    );
  const showCheck = selected && !rightIcon && indicator === 'check';
  const resolvedRight = showCheck ? (
    <CheckIcon className={getItemCheckClassName()} data-check />
  ) : (
    rightIcon
  );
  const Comp = live ? (context?.itemAs ?? 'li') : 'div';
  const optionLabel = [getNodeText(children), getNodeText(supportingText)]
    .filter(Boolean)
    .join(' ');

  function handleMouseDown(event: MouseEvent<HTMLElement>) {
    if (!context || disabled || !value) {
      return;
    }

    event.preventDefault();
  }

  function handleClick() {
    if (!context || disabled || !value) {
      return;
    }

    context.onSelect(value);
  }

  function handleMouseMove() {
    if (!context || disabled || !value) {
      return;
    }

    context.onHighlight(value);
  }

  const hasDescription = supportingText != null && supportingText !== '';

  return (
    <Comp
      aria-disabled={live && disabled ? true : undefined}
      aria-label={live && optionLabel ? optionLabel : undefined}
      aria-selected={live ? selected : undefined}
      className={getItemClassName({
        className,
        disabled,
        interaction,
        live,
      })}
      data-highlighted={highlighted || undefined}
      data-selected={selected || undefined}
      data-size={itemSize}
      data-slot="dropdown-item"
      id={optionId}
      onClick={live ? handleClick : undefined}
      onMouseDown={live ? handleMouseDown : undefined}
      onMouseMove={live ? handleMouseMove : undefined}
      role={live ? 'option' : undefined}
    >
      {resolvedLeft ? (
        <span aria-hidden className="contents" data-slot="dropdown-item-left">
          {resolvedLeft}
        </span>
      ) : null}
      {hasDescription ? (
        <span className={itemTextClass} data-slot="dropdown-item-text">
          <span>{children}</span>
          <span className={itemDescClass}>{supportingText}</span>
        </span>
      ) : (
        <span className="contents" data-slot="dropdown-item-text">
          {children}
        </span>
      )}
      {resolvedRight ? (
        <span aria-hidden className="contents" data-slot="dropdown-item-right">
          {resolvedRight}
        </span>
      ) : null}
    </Comp>
  );
}
