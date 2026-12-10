import type { ComponentProps, ReactNode } from 'react';

/** `default` is the Design System tree (32px rows, one indent step per level). `rich` is the design file's case and treatment rows. */
export const TREE_VARIANTS = ['default', 'rich'] as const;

export const TREE_DOT_TONES = ['neutral', 'success', 'warning', 'danger', 'brand'] as const;

export const TREE_TILE_TONES = ['neutral', 'brand'] as const;

export type TreeVariant = (typeof TREE_VARIANTS)[number];

export type TreeDotTone = (typeof TREE_DOT_TONES)[number];

export type TreeTileTone = (typeof TREE_TILE_TONES)[number];

/** Trailing status of a `rich` row. The label is read out and shown as the hover title; the colour alone never carries it. */
export interface TreeStatus {
  label: string;
  tone: TreeDotTone;
}

export interface TreeNode {
  /** Given `children` (even an empty list) the node is a branch that expands and collapses. */
  children?: readonly TreeNode[];
  /** Trailing number of a `default` row. */
  count?: ReactNode;
  /** Second line of a `rich` row. */
  description?: ReactNode;
  disabled?: boolean;
  /** Icon shown while the branch is expanded, for example an open folder. Falls back to `icon`. */
  expandedIcon?: ReactNode;
  icon?: ReactNode;
  /** Unique across the whole tree. */
  id: string;
  label: string;
  /** `rich` only: trailing status dot. */
  status?: TreeStatus;
  /** `rich` only: tone of the leading icon tile. */
  tileTone?: TreeTileTone;
  /** `rich` only: a badge or count shown before the chevron. */
  trailing?: ReactNode;
}

export interface TreeProps extends Omit<ComponentProps<'ul'>, 'children' | 'onSelect' | 'role'> {
  /** Ids of the expanded branches, when the app owns the state. */
  expanded?: readonly string[];
  /** Ids expanded on first render. */
  defaultExpanded?: readonly string[];
  items: readonly TreeNode[];
  onExpandedChange?: (expanded: string[]) => void;
  /** Called when a leaf is chosen with a click, Enter or Space. */
  onSelect?: (id: string, node: TreeNode) => void;
  /** Id of the selected leaf (`null` for none), when the app owns the state. */
  selected?: string | null;
  /** Id selected on first render. */
  defaultSelected?: string | null;
  variant?: TreeVariant;
}

export interface FlatTreeItem {
  branch: boolean;
  disabled: boolean;
  id: string;
  level: number;
  node: TreeNode;
  parentId: string | null;
}

export type TreeKeyAction =
  | { type: 'collapse'; id: string }
  | { type: 'expand'; id: string }
  | { type: 'focus'; id: string }
  | { type: 'activate' }
  | { type: 'none' };
