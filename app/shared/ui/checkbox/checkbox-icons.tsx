import { cn } from '@/shared/lib/utils';
import { CheckIcon, MinusIcon } from '@/shared/ui/icons';

import { glyphClass } from './constants';
import type { CheckboxCheck } from './types';

export function CheckboxGlyph({ check }: { check: CheckboxCheck }) {
  if (check === 'indeterminate') {
    return <MinusIcon aria-hidden className={glyphClass} />;
  }

  return <CheckIcon aria-hidden className={cn(glyphClass, check !== 'checked' && 'invisible')} />;
}
