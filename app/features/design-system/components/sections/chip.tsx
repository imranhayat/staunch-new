import { useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import {
  Chip,
  CHIP_INTERACTIONS,
  CHIP_SIZES,
  CHIP_VARIANTS,
  type ChipCountTone,
  type ChipSize,
  type ChipVariant,
} from '@/shared/ui/chip';
import { ImageIcon, XIcon } from '@/shared/ui/icons';

const SIZES: { id: string; label: string; size: ChipSize }[] = [
  { id: 'default', label: 'Default (28px)', size: 'sm' },
  { id: 'md', label: 'Medium (32px)', size: 'md' },
];
const TONES: ChipCountTone[] = ['success', 'warning', 'danger'];
const FILTERS: { count: number; label: string; tone?: ChipCountTone }[] = [
  { count: 14, label: 'All' },
  { count: 4, label: 'On track', tone: 'success' },
  { count: 6, label: 'Inconsistent', tone: 'warning' },
  { count: 4, label: 'At risk', tone: 'danger' },
];

function noop() {}

function FilterGroup() {
  const [selected, setSelected] = useState('All');

  return (
    <div aria-label="Filter by status" className="flex flex-wrap gap-2" role="group">
      {FILTERS.map(({ count, label, tone }) => (
        <Chip
          count={count}
          countTone={tone}
          key={label}
          onClick={() => setSelected(label)}
          selected={label === selected}
          size="md"
        >
          {label}
        </Chip>
      ))}
    </div>
  );
}

function ChoiceGroup() {
  const [selected, setSelected] = useState('Lower back');

  return (
    <div aria-label="Body part" className="flex flex-wrap gap-2" role="group">
      {['Lower back', 'Hip', 'Knee'].map((label) => (
        <Chip
          key={label}
          onClick={() => setSelected(label)}
          selected={label === selected}
          size="md"
          variant="choice"
        >
          {label}
        </Chip>
      ))}
    </div>
  );
}

function ChipAdornment() {
  return <ImageIcon />;
}

function ChipDismiss() {
  return <XIcon />;
}

function StatesExample({ variant }: { variant: ChipVariant }) {
  return (
    <div className="flex flex-col gap-4">
      {CHIP_SIZES.map((size) => (
        <div className="flex flex-wrap items-center gap-4" key={size}>
          {CHIP_INTERACTIONS.map((interaction) => (
            <Chip
              count={24}
              interaction={interaction}
              key={interaction}
              leftAdornment={<ChipAdornment />}
              rightIcon={<ChipDismiss />}
              size={size}
              variant={variant}
            >
              Label
            </Chip>
          ))}
        </div>
      ))}
    </div>
  );
}

function InteractiveExample() {
  const [selected, setSelected] = useState(['allergies', 'imaging']);
  const [inputChips, setInputChips] = useState(['Penicillin', 'MRI']);

  function toggle(id: string) {
    setSelected((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Chip
          count={12}
          leftAdornment={<ChipAdornment />}
          onClick={() => toggle('allergies')}
          selected={selected.includes('allergies')}
        >
          Allergies
        </Chip>
        <Chip
          count={4}
          leftAdornment={<ChipAdornment />}
          onClick={() => toggle('imaging')}
          selected={selected.includes('imaging')}
        >
          Imaging
        </Chip>
        <Chip
          leftAdornment={<ChipAdornment />}
          onClick={() => toggle('labs')}
          selected={selected.includes('labs')}
          size="lg"
        >
          Labs
        </Chip>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {inputChips.map((chip) => (
          <Chip
            key={chip}
            leftAdornment={<ChipAdornment />}
            onRemove={() => setInputChips((current) => current.filter((value) => value !== chip))}
            variant="input"
          >
            {chip}
          </Chip>
        ))}
      </div>
    </div>
  );
}

export function ChipSection() {
  return (
    <ComponentSection
      description="Fully rounded pill that filters a list. Selected chips take a subtle primary fill, a primary border and a leading check. The choice variant is for form answers. Removable chips hold entered values."
      id="chip"
      title="Chip"
    >
      <Example
        title="Filter group"
        description="One chip stays pressed. Counts carry a status tint."
      >
        <DsCase id="FilterChip-group">
          <FilterGroup />
        </DsCase>
      </Example>

      {SIZES.map(({ id, label, size }) => (
        <Example key={id} title={label}>
          <DsCase id={`FilterChip-${id}-rest`}>
            <Chip size={size}>Pending</Chip>
          </DsCase>
          <DsCase id={`FilterChip-${id}-pressed`}>
            <Chip selected size={size}>
              Pending
            </Chip>
          </DsCase>
          <DsCase id={`FilterChip-${id}-disabled`}>
            <Chip disabled size={size}>
              Pending
            </Chip>
          </DsCase>
          <DsCase id={`FilterChip-${id}-pressed-disabled`}>
            <Chip disabled selected size={size}>
              Pending
            </Chip>
          </DsCase>
          <DsCase id={`FilterChip-${id}-count`}>
            <Chip count={14} size={size}>
              All
            </Chip>
          </DsCase>
          <DsCase id={`FilterChip-${id}-count-pressed`}>
            <Chip count={14} selected size={size}>
              All
            </Chip>
          </DsCase>
          {TONES.map((tone) => (
            <DsCase id={`FilterChip-${id}-count-${tone}`} key={tone}>
              <Chip count={4} countTone={tone} size={size}>
                Status
              </Chip>
            </DsCase>
          ))}
          <DsCase id={`FilterChip-${id}-removable`}>
            <Chip onRemove={noop} size={size}>
              Design
            </Chip>
          </DsCase>
        </Example>
      ))}

      <Example
        title="Choice"
        description="Form variant: softer primary edge, the check shows when pressed."
      >
        <DsCase id="FilterChip-choice-rest">
          <Chip size="md" variant="choice">
            Lower back
          </Chip>
        </DsCase>
        <DsCase id="FilterChip-choice-pressed">
          <Chip selected size="md" variant="choice">
            Lower back
          </Chip>
        </DsCase>
        <DsCase id="FilterChip-choice-rest-disabled">
          <Chip disabled size="md" variant="choice">
            Lower back
          </Chip>
        </DsCase>
        <DsCase id="FilterChip-choice-pressed-disabled">
          <Chip disabled selected size="md" variant="choice">
            Lower back
          </Chip>
        </DsCase>
        <DsCase id="FilterChip-choice-group">
          <ChoiceGroup />
        </DsCase>
      </Example>
      {CHIP_VARIANTS.map((variant) => (
        <Example
          contentClassName="block"
          description={
            variant === 'input'
              ? 'Input chips start on a muted surface. Count badges stay primary until hover.'
              : 'Filter chips start on white. Count badges turn primary when selected.'
          }
          key={variant}
          title={variant === 'input' ? 'Input' : variant === 'choice' ? 'Choice states' : 'Default'}
        >
          <StatesExample variant={variant} />
        </Example>
      ))}

      <Example
        contentClassName="block"
        description="Click a filter chip to select it. Remove an input chip with the trailing control."
        title="Interactive"
      >
        <InteractiveExample />
      </Example>
    </ComponentSection>
  );
}
