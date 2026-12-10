import { cn } from '@/shared/lib/utils';

import {
  itemFillClass,
  itemPreviewClass,
  itemPreviewHoverClass,
  itemPreviewUnderlineHoverClass,
  itemSizeClass,
  itemVariantClass,
  rootFullWidthClass,
  rootVariantClass,
} from './constants';
import type { TabItemInteraction, TabsSize, TabsVariant } from './types';

export function getTabId(tabsId: string, value: string) {
  return `${tabsId}-tab-${value}`;
}

export function getPanelId(tabsId: string, value: string) {
  return `${tabsId}-panel-${value}`;
}

export function getRootClassName(variant: TabsVariant, fullWidth: boolean, className?: string) {
  return cn(rootVariantClass[variant], fullWidth && rootFullWidthClass, className);
}

export function getItemClassName({
  className,
  fullWidth,
  interaction,
  size,
  variant,
}: {
  className?: string;
  fullWidth: boolean;
  interaction?: TabItemInteraction;
  size: TabsSize;
  variant: TabsVariant;
}) {
  const isPreview = interaction !== undefined;
  const hovered = interaction === 'hover' || interaction === 'active-hover';

  return cn(
    'group/tab',
    itemVariantClass[variant],
    itemSizeClass[variant][size],
    fullWidth && itemFillClass,
    isPreview && itemPreviewClass,
    hovered && (variant === 'pill' ? itemPreviewHoverClass : itemPreviewUnderlineHoverClass),
    className,
  );
}

export function isTabSelected(interaction: TabItemInteraction | undefined) {
  return interaction === 'active' || interaction === 'active-hover';
}
