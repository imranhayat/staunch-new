import { cn } from '@/shared/lib/utils';

import {
  dotClass,
  dotToneClass,
  levelPaddingClass,
  partToneClass,
  richRowClass,
  rowClass,
} from './constants';
import type { FlatTreeItem, TreeDotTone, TreeKeyAction, TreeNode, TreeVariant } from './types';

export function getRowClassName(variant: TreeVariant, level: number, className?: string) {
  if (variant === 'rich') return cn(richRowClass, className);

  return cn(rowClass, levelPaddingClass[Math.min(Math.max(level, 1), 5)], className);
}

export function getPartClassName(selected: boolean, disabled: boolean, className?: string) {
  const tone = disabled ? 'disabled' : selected ? 'selected' : 'idle';

  return cn(partToneClass[tone], className);
}

export function getDotClassName(tone: TreeDotTone) {
  return cn(dotClass, dotToneClass[tone]);
}

export function isBranch(node: TreeNode) {
  return node.children !== undefined;
}

/** The items a user can see, in reading order: a collapsed branch hides its children. */
export function flattenVisible(
  items: readonly TreeNode[],
  expanded: ReadonlySet<string>,
  level = 1,
  parentId: string | null = null,
): FlatTreeItem[] {
  return items.flatMap((node) => {
    const branch = isBranch(node);
    const self: FlatTreeItem = {
      branch,
      disabled: node.disabled === true,
      id: node.id,
      level,
      node,
      parentId,
    };

    return branch && expanded.has(node.id)
      ? [self, ...flattenVisible(node.children ?? [], expanded, level + 1, node.id)]
      : [self];
  });
}

/** What a key does on item `id`: move focus, expand or collapse a branch, or choose the item. */
export function getKeyAction(
  flat: readonly FlatTreeItem[],
  id: string,
  key: string,
  expanded: ReadonlySet<string>,
): TreeKeyAction {
  const enabled = flat.filter((item) => !item.disabled);
  const index = enabled.findIndex((item) => item.id === id);
  const current = enabled[index];
  if (!current) return { type: 'none' };

  const focus = (target: FlatTreeItem | undefined): TreeKeyAction =>
    target ? { type: 'focus', id: target.id } : { type: 'none' };

  switch (key) {
    case 'ArrowDown':
      return focus(enabled[index + 1]);
    case 'ArrowUp':
      return focus(enabled[index - 1]);
    case 'Home':
      return focus(enabled[0]);
    case 'End':
      return focus(enabled.at(-1));
    case 'ArrowRight':
      if (!current.branch) return { type: 'none' };
      if (!expanded.has(id)) return { type: 'expand', id };
      return focus(enabled.find((item) => item.parentId === id));
    case 'ArrowLeft':
      if (current.branch && expanded.has(id)) return { type: 'collapse', id };
      return focus(enabled.find((item) => item.id === current.parentId));
    case 'Enter':
    case ' ':
      return { type: 'activate' };
    default:
      return { type: 'none' };
  }
}

/** Id that holds the single tab stop: the focused item if still visible, else the selection, else the first. */
export function getTabStopId(
  flat: readonly FlatTreeItem[],
  focusedId: string | null,
  selectedId: string | null,
) {
  const enabled = flat.filter((item) => !item.disabled);
  const pick = (id: string | null) => enabled.find((item) => item.id === id)?.id;

  return pick(focusedId) ?? pick(selectedId) ?? enabled[0]?.id ?? null;
}
