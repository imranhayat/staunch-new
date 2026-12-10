import { cn } from '@/shared/lib/utils';

import { panelClass } from './constants';
import type { DetailPanelProps } from './types';

export function getDetailPanelClassName(className?: string) {
  return cn(panelClass, className);
}

export function getDetailPanelState(open: DetailPanelProps['open']) {
  return open === false ? 'closed' : 'open';
}
