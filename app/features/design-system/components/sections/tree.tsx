import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Badge } from '@/shared/ui/badge';
import { FileIcon, FolderIcon, FolderOpenIcon } from '@/shared/ui/icons';
import { Tree, type TreeNode } from '@/shared/ui/tree';

import { TreeRichSpecimens } from './tree-rich';

const file = (id: string, label: string, extra?: Partial<TreeNode>): TreeNode => ({
  icon: <FileIcon />,
  id,
  label,
  ...extra,
});

const folder = (
  id: string,
  label: string,
  children: readonly TreeNode[],
  extra?: Partial<TreeNode>,
): TreeNode => ({
  children,
  expandedIcon: <FolderOpenIcon />,
  icon: <FolderIcon />,
  id,
  label,
  ...extra,
});

const PROJECT_FILES: TreeNode[] = [
  folder(
    'design',
    'Design',
    [
      folder('brand', 'Brand', [
        file('logo', 'Logo.svg'),
        file('guidelines', 'Guidelines.pdf'),
        folder('archive', 'Archive', [], { count: 14 }),
      ]),
      folder('icons', 'Icons', [], { count: 40 }),
      file('notes', 'Notes.md'),
    ],
    { count: 24 },
  ),
  folder('engineering', 'Engineering', [], { count: 8 }),
  folder('contracts', 'Contracts', [], { count: 3, disabled: true }),
  file('readme', 'README.md'),
];

const LEVELS: TreeNode[] = [
  folder('l1', 'Level 1', [
    folder('l2', 'Level 2', [
      folder('l3', 'Level 3', [folder('l4', 'Level 4', [file('l5', 'Level 5')])]),
    ]),
  ]),
];

const ONE = (node: TreeNode) => [node];

function Frame({ children, width = 'w-70' }: { children: React.ReactNode; width?: string }) {
  return <div className={width}>{children}</div>;
}

export function TreeSection() {
  return (
    <ComponentSection
      description="Hierarchical list for files, folders and categories. Rows are 32px and indent 16px per level; one leaf is selected. The tree owns expanding, collapsing and arrow-key movement, and can be controlled with expanded, selected and onSelect."
      id="tree"
      title="Tree"
    >
      <Example
        contentClassName="block"
        description="Click a folder to expand it, a leaf to select it. Tab enters the tree on one item; Up, Down, Left, Right, Home, End, Enter and Space move and choose."
        title="Interactive"
      >
        <Frame>
          <Tree
            aria-label="Interactive project files"
            defaultExpanded={['design', 'brand']}
            defaultSelected="guidelines"
            items={PROJECT_FILES}
          />
        </Frame>
      </Example>

      <Example
        contentClassName="block"
        description="Design opened, Guidelines.pdf selected, Contracts disabled."
        title="Full tree"
      >
        <DsCase id="Tree-full">
          <Frame>
            <Tree
              aria-label="Project files"
              expanded={['design', 'brand']}
              items={PROJECT_FILES}
              selected="guidelines"
            />
          </Frame>
        </DsCase>
      </Example>

      <Example
        description="Default, selected, disabled, collapsed folder, expanded folder, disabled folder and a label that is cut off."
        title="Row states"
      >
        <DsCase id="Tree-row-default">
          <Frame>
            <Tree aria-label="Row default" items={ONE(file('a', 'Default'))} />
          </Frame>
        </DsCase>
        <DsCase id="Tree-row-selected">
          <Frame>
            <Tree aria-label="Row selected" items={ONE(file('a', 'Selected'))} selected="a" />
          </Frame>
        </DsCase>
        <DsCase id="Tree-row-disabled">
          <Frame>
            <Tree
              aria-label="Row disabled"
              items={ONE(file('a', 'Disabled', { disabled: true }))}
            />
          </Frame>
        </DsCase>
        <DsCase id="Tree-row-folder-collapsed">
          <Frame>
            <Tree
              aria-label="Row collapsed folder"
              expanded={[]}
              items={ONE(folder('a', 'Collapsed folder', [file('b', 'Child')], { count: 5 }))}
            />
          </Frame>
        </DsCase>
        <DsCase id="Tree-row-folder-expanded">
          <Frame>
            <Tree
              aria-label="Row expanded folder"
              expanded={['a']}
              items={ONE(folder('a', 'Expanded folder', [], { count: 5 }))}
            />
          </Frame>
        </DsCase>
        <DsCase id="Tree-disabled-folder">
          <Frame>
            <Tree
              aria-label="Disabled folder"
              expanded={[]}
              items={ONE(folder('a', 'Contracts', [], { count: 3, disabled: true }))}
            />
          </Frame>
        </DsCase>
        <DsCase id="Tree-row-long-label">
          <Frame width="w-50">
            <Tree
              aria-label="Row long label"
              items={ONE(file('a', 'A very long file name that must be cut with an ellipsis.pdf'))}
            />
          </Frame>
        </DsCase>
      </Example>

      <Example
        contentClassName="block"
        description="Five levels, each indented 16px more than the one above."
        title="Levels"
      >
        <DsCase id="Tree-levels">
          <Frame>
            <Tree aria-label="Levels" expanded={['l1', 'l2', 'l3', 'l4']} items={LEVELS} />
          </Frame>
        </DsCase>
      </Example>

      <Example
        contentClassName="block"
        description="count is any node: a number, or a Badge for a highlighted tally."
        title="Counts"
      >
        <Frame>
          <Tree
            aria-label="Categories"
            items={[
              folder('open', 'Open requests', [file('r1', 'Records request')], {
                count: <Badge size="sm">12</Badge>,
              }),
              folder('done', 'Completed', [], { count: 48 }),
            ]}
          />
        </Frame>
      </Example>

      <TreeRichSpecimens />
    </ComponentSection>
  );
}
