import { cn } from '@/shared/lib/utils';
import { Toggle } from '@/shared/ui/toggle';

import { tileClass } from './constants';
import type { ChoiceTileProps } from './types';

/** An icon-over-label toggle for `ChoiceList layout="grid"`. `pressed` is the selected state (`aria-pressed`). */
export function ChoiceTile({ children, className, icon, ...props }: ChoiceTileProps) {
  return (
    <Toggle
      {...props}
      className={cn(tileClass, className)}
      data-slot="choice-tile"
      size="default"
      variant="outline"
    >
      {icon}
      <span>{children}</span>
    </Toggle>
  );
}
