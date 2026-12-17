import { cn } from '@/shared/lib/utils';

import {
  baseClass,
  blockClass,
  busyClass,
  emptyStateActionClass,
  headerLiftTransform,
  hitAreaClass,
  ICON_SIZES,
  iconOnlySizeClass,
  linkClass,
  linkHitAreaClass,
  linkSizeClass,
  pageActionsLiftClass,
  sizeClass,
  variantClass,
} from './constants';
import { isSiteVariant, siteSizeClass } from './site-variants';
import type {
  ButtonDsSize,
  ButtonDsVariant,
  ButtonIconSize,
  ButtonSizeValue,
  ButtonVariant,
} from './types';

export function isIconSize(size: ButtonSizeValue): size is ButtonIconSize {
  return ICON_SIZES.has(size);
}

export function resolveVariant(variant: ButtonVariant): ButtonDsVariant | 'link' {
  if (variant === 'default') return 'primary';
  if (variant === 'outline') return 'secondary';
  return variant;
}

/** DS size for `data-size`: the legacy 56px sizes report as `lg`. */
export function resolveSize(size: ButtonSizeValue): ButtonDsSize {
  if (size === 'xl' || size === 'icon-xl') return 'lg';
  if (size === 'icon-sm') return 'sm';
  if (size === 'icon-md') return 'md';
  if (size === 'icon-lg') return 'lg';
  return size;
}

/** Class-map key: `xl` and `icon-xl` keep their legacy 56px dimensions. */
export function resolveClassSize(size: ButtonSizeValue): ButtonDsSize | 'xl' {
  if (size === 'xl' || size === 'icon-xl') return 'xl';
  return resolveSize(size);
}

interface ClassNameOptions {
  block: boolean;
  busy: boolean;
  className?: string;
  size: ButtonSizeValue;
  variant: ButtonVariant;
}

export function getButtonClassName({ block, busy, className, size, variant }: ClassNameOptions) {
  const dsVariant = resolveVariant(variant);
  const dsSize = resolveClassSize(size);

  if (dsVariant === 'link') {
    return cn(linkClass, linkHitAreaClass, linkSizeClass[dsSize], block && blockClass, className);
  }

  const iconOnly = isIconSize(size);
  return cn(
    baseClass,
    hitAreaClass,
    variantClass[dsVariant],
    sizeClass[dsSize],
    isSiteVariant(dsVariant) && siteSizeClass(dsVariant, dsSize),
    iconOnly
      ? [iconOnlySizeClass[dsSize], headerLiftTransform]
      : [pageActionsLiftClass[dsVariant], emptyStateActionClass],
    busy && busyClass,
    block && blockClass,
    className,
  );
}
