import { groupClass, itemClass, richGroupClass } from './constants';
import { useTreeContext } from './tree-context';
import { TreeRichRow, TreeRow } from './tree-row';
import type { TreeNode } from './types';
import { isBranch } from './utils';

interface TreeItemProps {
  level: number;
  node: TreeNode;
}

/** One `treeitem` and, while it is expanded, its `group` of children. */
export function TreeItem({ level, node }: TreeItemProps) {
  const { expanded, onActivate, onFocusItem, onKeyDown, selectedId, tabStopId, variant } =
    useTreeContext();
  const branch = isBranch(node);
  const disabled = node.disabled === true;
  const isExpanded = branch && expanded.has(node.id);
  const selected = !branch && selectedId === node.id;
  const Row = variant === 'rich' ? TreeRichRow : TreeRow;

  return (
    <li
      aria-disabled={disabled || undefined}
      aria-expanded={branch ? isExpanded : undefined}
      aria-level={level}
      aria-selected={branch || disabled ? undefined : selected}
      className={itemClass}
      data-node-id={node.id}
      data-slot="tree-item"
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest('li') !== event.currentTarget) {
          return;
        }
        if (!disabled) onActivate(node);
      }}
      onFocus={(event) => {
        if (event.target === event.currentTarget) onFocusItem(node.id);
      }}
      onKeyDown={(event) => {
        if (event.target === event.currentTarget) onKeyDown(event, node);
      }}
      role="treeitem"
      tabIndex={tabStopId === node.id ? 0 : -1}
    >
      <Row
        branch={branch}
        disabled={disabled}
        expanded={isExpanded}
        level={level}
        node={node}
        selected={selected}
      />
      {isExpanded && node.children?.length ? (
        <ul
          className={variant === 'rich' ? richGroupClass : groupClass}
          data-slot="tree-group"
          role="group"
        >
          {node.children.map((child) => (
            <TreeItem key={child.id} level={level + 1} node={child} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}
