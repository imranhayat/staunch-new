import type { KeyboardEvent } from 'react';
import { useMemo, useState } from 'react';

import { cn } from '@/shared/lib/utils';

import { treeClass } from './constants';
import { TreeContext } from './tree-context';
import { TreeItem } from './tree-item';
import type { TreeNode, TreeProps } from './types';
import { useControllableState } from './use-controllable-state';
import { flattenVisible, getKeyAction, getTabStopId, isBranch } from './utils';

/**
 * Hierarchical list for files, folders and categories. Folders expand and collapse, one leaf is selected.
 * Keys: Up and Down move, Right opens or enters a branch, Left closes it or goes to the parent, Home and End
 * jump to the ends, Enter and Space toggle a branch or select a leaf. Exactly one item is in the tab order.
 */
export function Tree({
  className,
  defaultExpanded,
  defaultSelected = null,
  expanded: expandedProp,
  items,
  onExpandedChange,
  onSelect,
  selected: selectedProp,
  variant = 'default',
  ...props
}: TreeProps) {
  const [expandedIds, setExpandedIds] = useControllableState<readonly string[]>(
    expandedProp,
    defaultExpanded ?? [],
    onExpandedChange ? (next) => onExpandedChange([...next]) : undefined,
  );
  const [selectedId, setSelectedId] = useControllableState<string | null>(
    selectedProp,
    defaultSelected,
  );
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const expanded = useMemo(() => new Set(expandedIds), [expandedIds]);
  const flat = useMemo(() => flattenVisible(items, expanded), [items, expanded]);
  const tabStopId = getTabStopId(flat, focusedId, selectedId);

  const toggle = (id: string) => {
    setExpandedIds(
      expanded.has(id) ? expandedIds.filter((item) => item !== id) : [...expandedIds, id],
    );
  };

  const activate = (node: TreeNode) => {
    if (isBranch(node)) {
      toggle(node.id);
      return;
    }
    setSelectedId(node.id);
    onSelect?.(node.id, node);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>, node: TreeNode) => {
    const action = getKeyAction(flat, node.id, event.key, expanded);
    if (action.type === 'none') return;
    event.preventDefault();

    if (action.type === 'activate') activate(node);
    else if (action.type === 'expand') toggle(action.id);
    else if (action.type === 'collapse') toggle(action.id);
    else {
      const root = event.currentTarget.closest('[role="tree"]');
      root?.querySelector<HTMLElement>(`[data-node-id="${CSS.escape(action.id)}"]`)?.focus();
    }
  };

  const context = {
    expanded,
    onActivate: activate,
    onFocusItem: setFocusedId,
    onKeyDown: handleKeyDown,
    selectedId,
    tabStopId,
    variant,
  };

  return (
    <TreeContext value={context}>
      <ul
        {...props}
        className={cn(treeClass, className)}
        data-slot="tree"
        data-variant={variant !== 'default' ? variant : undefined}
        role="tree"
      >
        {items.map((node) => (
          <TreeItem key={node.id} level={1} node={node} />
        ))}
      </ul>
    </TreeContext>
  );
}
