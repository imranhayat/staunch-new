import { createContext, use } from 'react';

import type { TreeNode, TreeVariant } from './types';

export interface TreeContextValue {
  expanded: ReadonlySet<string>;
  onActivate: (node: TreeNode) => void;
  onFocusItem: (id: string) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLElement>, node: TreeNode) => void;
  selectedId: string | null;
  tabStopId: string | null;
  variant: TreeVariant;
}

export const TreeContext = createContext<TreeContextValue | null>(null);

export function useTreeContext() {
  const context = use(TreeContext);
  if (!context) throw new Error('TreeItem must render inside a Tree');

  return context;
}
