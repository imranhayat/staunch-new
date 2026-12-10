import { cn } from '@/shared/lib/utils';

import {
  itemBlockClass,
  itemClass,
  itemIconOnlyClass,
  itemPreviewClass,
  itemPreviewHoverClass,
  itemSizeClass,
  rootBlockClass,
  rootClass,
  rootSizeClass,
} from './constants';
import type { SegmentedItemInteraction, SegmentedSize } from './types';

export function getRootClassName(size: SegmentedSize, block: boolean, className?: string) {
  return cn(rootClass, rootSizeClass[size], block && rootBlockClass, className);
}

export function getItemClassName({
  block,
  className,
  iconOnly,
  interaction,
  size,
}: {
  block: boolean;
  className?: string;
  iconOnly: boolean;
  interaction?: SegmentedItemInteraction;
  size: SegmentedSize;
}) {
  const isPreview = interaction !== undefined;

  return cn(
    itemClass,
    itemSizeClass[size],
    block && itemBlockClass,
    iconOnly && itemIconOnlyClass,
    isPreview && itemPreviewClass,
    interaction === 'hover' && itemPreviewHoverClass,
    className,
  );
}
