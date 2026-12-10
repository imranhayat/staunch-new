import { useCallback, useLayoutEffect, useRef } from 'react';

import { focusNeighbor, moveFocus } from '@/shared/lib/focus';
import { cn } from '@/shared/lib/utils';
import { Badge } from '@/shared/ui/badge';
import { XIcon } from '@/shared/ui/icons';

import { ChipCheck, ChipRemove } from './chip-parts';
import { iconClass, mainClass } from './constants';
import type { ChipProps } from './types';
import {
  getChipClassName,
  getCountBadgeVariant,
  isChipSelected,
  resolveSize,
  resolveVariant,
} from './utils';

function chipButton(element: Element | null) {
  if (!(element instanceof HTMLElement) || element.dataset.slot !== 'chip') {
    return null;
  }

  if (element instanceof HTMLButtonElement) {
    return element;
  }

  return (
    element.querySelector<HTMLButtonElement>('[data-slot="chip-remove"]') ??
    element.querySelector<HTMLButtonElement>('button')
  );
}

/**
 * SaaS Temp chip: a filter toggle (`aria-pressed`), a form choice (`variant="choice"`) or, with
 * `onRemove`, a removable value. `size` sm is 28px and md 32px.
 */
export function Chip({
  children,
  className,
  count,
  countTone,
  disabled,
  interaction,
  leftAdornment,
  onClick,
  onRemove,
  removeLabel,
  rightIcon,
  selected,
  size = 'sm',
  type = 'button',
  variant = 'default',
  ...props
}: ChipProps) {
  const restoreRef = useRef<HTMLElement | null>(null);
  const isPreview = interaction !== undefined;

  const setRestoreNode = useCallback((node: HTMLElement | null) => {
    restoreRef.current = node;
  }, []);

  useLayoutEffect(() => {
    const node = restoreRef.current;

    return () => {
      // Focus is inside this chip, and the chip is leaving the page.
      if (!node?.contains(document.activeElement)) {
        return;
      }

      const nextChip =
        chipButton(node.nextElementSibling) ?? chipButton(node.previousElementSibling);

      if (nextChip) {
        moveFocus(nextChip);
        return;
      }

      focusNeighbor(node);
    };
  }, []);

  const isSelected = isChipSelected(selected, interaction);
  const showRemove = Boolean(onRemove) && !isPreview;
  const toggleable = !showRemove && !isPreview;
  const showCheck = isSelected && !showRemove;
  const resolvedRemoveLabel =
    removeLabel ?? (typeof children === 'string' ? `Remove ${children}` : 'Remove');
  const classNames = getChipClassName({
    className,
    interaction,
    interactive: toggleable,
    selected: isSelected,
    size,
    variant,
  });
  const dataAttributes = {
    'data-interaction': interaction,
    'data-selected': isSelected || undefined,
    'data-size': resolveSize(size),
    'data-slot': 'chip',
    'data-variant': resolveVariant(variant),
  };
  const removeIcon = rightIcon ?? <XIcon className="size-icon-sm" />;
  const content = (
    <>
      {showCheck ? <ChipCheck variant={variant} /> : null}
      {leftAdornment ? (
        <span className={iconClass} data-slot="chip-adornment">
          {leftAdornment}
        </span>
      ) : null}
      {typeof children === 'string' || typeof children === 'number' ? (
        <span>{children}</span>
      ) : (
        children
      )}
      {count == null ? null : typeof count === 'string' || typeof count === 'number' ? (
        <Badge
          className={isSelected ? 'bg-bg-raised' : undefined}
          size="sm"
          variant={
            countTone ?? getCountBadgeVariant({ interaction, selected: isSelected, variant })
          }
        >
          {count}
        </Badge>
      ) : (
        count
      )}
      {rightIcon && !showRemove ? (
        <span className={iconClass} data-slot="chip-icon">
          {rightIcon}
        </span>
      ) : null}
    </>
  );

  if (showRemove) {
    return (
      <span
        {...dataAttributes}
        aria-disabled={disabled || undefined}
        className={cn(classNames, disabled && 'cursor-not-allowed')}
        data-disabled={disabled || undefined}
        ref={setRestoreNode}
      >
        {onClick ? (
          <button
            {...props}
            aria-pressed={isSelected}
            className={mainClass}
            disabled={disabled}
            onClick={onClick}
            type={type}
          >
            {content}
          </button>
        ) : (
          content
        )}
        <ChipRemove disabled={disabled} label={resolvedRemoveLabel} onRemove={onRemove!}>
          {removeIcon}
        </ChipRemove>
      </span>
    );
  }

  if (isPreview) {
    return (
      <span {...dataAttributes} aria-pressed={isSelected} className={classNames}>
        {content}
      </span>
    );
  }

  return (
    <button
      {...props}
      {...dataAttributes}
      aria-pressed={isSelected}
      className={classNames}
      disabled={disabled}
      onClick={onClick}
      ref={setRestoreNode}
      type={type}
    >
      {content}
    </button>
  );
}
