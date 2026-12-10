import { createContext, useContext } from 'react';

import type { TabsSize, TabsVariant } from './types';

export type TabsContextValue = {
  fullWidth: boolean;
  id?: string;
  onValueChange: (value: string) => void;
  roving: boolean;
  size: TabsSize;
  value?: string;
  variant: TabsVariant;
};

export const TabsContext = createContext<TabsContextValue | null>(null);

export function useTabsContext() {
  return useContext(TabsContext);
}
