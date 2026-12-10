import { cn } from '@/shared/lib/utils';
import { IconTile } from '@/shared/ui/icon-tile';
import { ChevronRightIcon } from '@/shared/ui/icons';

import {
  chevronClass,
  countClass,
  iconClass,
  labelClass,
  richChevronClass,
  richDescriptionClass,
  richLabelClass,
  richTextClass,
  richTileClass,
  richTileSelectedClass,
  richTrailingClass,
  toggleClass,
} from './constants';
import type { TreeNode } from './types';
import { getDotClassName, getPartClassName, getRowClassName } from './utils';

interface TreeRowProps {
  branch: boolean;
  disabled: boolean;
  expanded: boolean;
  level: number;
  node: TreeNode;
  selected: boolean;
}

/** One 32px row of the Design System tree: toggle, icon, label and an optional count. */
export function TreeRow({ branch, disabled, expanded, level, node, selected }: TreeRowProps) {
  const part = (className?: string) => getPartClassName(selected, disabled, className);
  const icon = branch && expanded ? (node.expandedIcon ?? node.icon) : node.icon;

  return (
    <div
      className={getRowClassName('default', level)}
      data-disabled={disabled || undefined}
      data-level={level}
      data-selected={selected || undefined}
      data-slot="tree-row"
    >
      <span className={part(toggleClass)} data-slot="tree-toggle">
        {branch ? (
          <ChevronRightIcon className={part(cn(chevronClass, expanded && 'rotate-90'))} />
        ) : null}
      </span>
      {icon ? (
        <span aria-hidden className={part(iconClass)} data-slot="tree-icon">
          {icon}
        </span>
      ) : null}
      <span className={labelClass} data-slot="tree-label">
        {node.label}
      </span>
      {node.count !== undefined ? (
        <span className={part(countClass)} data-slot="tree-count">
          {node.count}
        </span>
      ) : null}
    </div>
  );
}

/** One row of the design file's case and treatment list: icon tile, two lines, status and chevron. */
export function TreeRichRow({ branch, disabled, expanded, node, selected }: TreeRowProps) {
  const tileTone = node.tileTone ?? 'neutral';

  return (
    <div
      className={getRowClassName('rich', 1)}
      data-disabled={disabled || undefined}
      data-selected={selected || undefined}
      data-slot="tree-row"
    >
      {node.icon ? (
        <IconTile
          aria-hidden
          className={cn(richTileClass[tileTone], selected && richTileSelectedClass)}
          data-slot="tree-icon"
          shape="circle"
          size="sm"
          tone={tileTone}
        >
          {node.icon}
        </IconTile>
      ) : null}
      <span className={richTextClass} data-slot="tree-text">
        <span className={richLabelClass} data-slot="tree-label">
          {node.label}
        </span>
        {node.description ? (
          <span className={richDescriptionClass} data-slot="tree-description">
            {node.description}
          </span>
        ) : null}
      </span>
      {node.trailing ? (
        <span className={richTrailingClass} data-slot="tree-trailing">
          {node.trailing}
        </span>
      ) : null}
      {node.status ? (
        <span data-slot="tree-status" data-tone={node.status.tone} title={node.status.label}>
          <span aria-hidden className={getDotClassName(node.status.tone)} />
          <span className="sr-only">{node.status.label}</span>
        </span>
      ) : null}
      {branch ? (
        <span className={richChevronClass} data-slot="tree-toggle">
          <ChevronRightIcon className={cn(chevronClass, expanded && 'rotate-90')} />
        </span>
      ) : null}
    </div>
  );
}
