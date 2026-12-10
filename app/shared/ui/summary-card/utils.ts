import { cn } from '@/shared/lib/utils';

import { summaryCardClass, summaryHeadClass, summaryMainClass, summaryRowClass } from './constants';

export function getSummaryCardClassName(className?: string) {
  return cn(summaryCardClass, className);
}

export function getSummaryCardHeadClassName(className?: string) {
  return cn(summaryHeadClass, className);
}

export function getSummaryRowClassName(className?: string) {
  return cn(summaryRowClass, className);
}

export function getSummaryRowMainClassName(className?: string) {
  return cn(summaryMainClass, className);
}
