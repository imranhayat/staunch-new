import { createContext, useContext } from 'react';

import type { SegmentedSize } from './types';

export type SegmentedContextValue = {
  block: boolean;
  iconOnly: boolean;
  onValueChange: (value: string) => void;
  roving: boolean;
  size: SegmentedSize;
  value?: string;
};

export const SegmentedContext = createContext<SegmentedContextValue | null>(null);

export function useSegmentedContext() {
  return useContext(SegmentedContext);
}
