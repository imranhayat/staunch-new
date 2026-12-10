import { DsCase } from '@/features/design-system/components/DsCase';
import { Example } from '@/features/design-system/components/Showcase';
import { Badge } from '@/shared/ui/badge';
import { BriefcaseIcon, StethoscopeIcon } from '@/shared/ui/icons';
import { Tree, TREE_DOT_TONES, type TreeNode } from '@/shared/ui/tree';

const treatment = (id: string, label: string, provider: string, extra?: Partial<TreeNode>) => ({
  description: provider,
  icon: <StethoscopeIcon />,
  id,
  label,
  ...extra,
});

const CASES: TreeNode[] = [
  {
    children: [
      treatment('pain', 'Pain management', 'Dr. Maria Alvarez', {
        status: { label: 'In treatment', tone: 'warning' },
      }),
      treatment('therapy', 'Physical therapy', 'Dr. Kevin Tran', {
        status: { label: 'Not started', tone: 'neutral' },
      }),
      treatment('chiro', 'Chiropractic', 'Dr. Sarah Bennett', {
        status: { label: 'Completed', tone: 'success' },
      }),
    ],
    description: 'CW-1031',
    icon: <BriefcaseIcon />,
    id: 'neck',
    label: 'Neck and lower back',
    tileTone: 'brand',
    trailing: (
      <Badge aria-label="4 need attention" tone="danger">
        4
      </Badge>
    ),
  },
  {
    children: [
      treatment('ortho', 'Orthopedics', 'Dr. Laura Chen', {
        status: { label: 'In treatment', tone: 'warning' },
      }),
    ],
    description: 'CW-1058',
    icon: <BriefcaseIcon />,
    id: 'knee',
    label: 'Left knee',
  },
];

const ONE: TreeNode[] = [CASES[1]];

const LEAF: TreeNode[] = [
  treatment('pain', 'Pain management', 'Dr. Maria Alvarez', {
    status: { label: 'In treatment', tone: 'warning' },
  }),
];

const TONES: TreeNode[] = TREE_DOT_TONES.map((tone) =>
  treatment(tone, `Status ${tone}`, 'Dr. Kevin Tran', { status: { label: tone, tone } }),
);

export function TreeRichSpecimens() {
  return (
    <>
      <Example
        contentClassName="block"
        description="Variant rich, from the patient left rail: a case with its treatments. A case row opens and closes; a treatment is selected and takes the brand tint."
        title="Rich rows, interactive"
      >
        <div className="w-75">
          <Tree
            aria-label="Cases and treatments"
            defaultExpanded={['neck']}
            defaultSelected="pain"
            items={CASES}
            variant="rich"
          />
        </div>
      </Example>

      <Example
        contentClassName="block"
        description="Case expanded with a danger count, treatments with a status dot, one treatment selected, a second case collapsed."
        title="Rich rows"
      >
        <DsCase id="TreeRich-full">
          <div className="w-75">
            <Tree
              aria-label="Cases and treatments, full"
              expanded={['neck']}
              items={CASES}
              selected="therapy"
              variant="rich"
            />
          </div>
        </DsCase>
      </Example>

      <Example
        description="A collapsed case, a treatment at rest, a selected treatment and every status dot tone. The dot always has a spoken label."
        title="Rich row states"
      >
        <DsCase id="TreeRich-case-collapsed">
          <div className="w-75">
            <Tree aria-label="Case collapsed" expanded={[]} items={ONE} variant="rich" />
          </div>
        </DsCase>
        <DsCase id="TreeRich-leaf-default">
          <div className="w-75">
            <Tree aria-label="Treatment default" items={LEAF} variant="rich" />
          </div>
        </DsCase>
        <DsCase id="TreeRich-leaf-selected">
          <div className="w-75">
            <Tree aria-label="Treatment selected" items={LEAF} selected="pain" variant="rich" />
          </div>
        </DsCase>
        <DsCase id="TreeRich-status-tones">
          <div className="w-75">
            <Tree aria-label="Status tones" items={TONES} variant="rich" />
          </div>
        </DsCase>
      </Example>
    </>
  );
}
