import { useEffect, useId, useRef, useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { useIsolatedCase } from '@/features/design-system/dsCaseStore';
import { scrollbarClass } from '@/shared/lib/scrollbar';
import { Avatar } from '@/shared/ui/avatar';
import { Chip } from '@/shared/ui/chip';
import { Dropdown, DropdownGroup, DropdownItem } from '@/shared/ui/dropdown';
import type {
  DropdownItemInteraction,
  DropdownItemSize,
  DropdownSize,
} from '@/shared/ui/dropdown/types';
import {
  Building2Icon,
  ChevronDownIcon,
  ChevronRightIcon,
  MapPinIcon,
  SunIcon,
  WavesIcon,
} from '@/shared/ui/icons';
import { Label } from '@/shared/ui/label';

const WIDTH = 'w-[320px]';
const OPEN_STAGE = 'h-[300px] w-[320px]';

const owners = (
  <DropdownGroup label="Team">
    <DropdownItem
      leftIcon={<Avatar size="sm">AM</Avatar>}
      supportingText="aarav@staunch.co"
      value="aarav"
    >
      Aarav Mehta
    </DropdownItem>
    <DropdownItem
      leftIcon={<Avatar size="sm">JK</Avatar>}
      supportingText="jia@staunch.co"
      value="jia"
    >
      Jia Kim
    </DropdownItem>
    <DropdownItem disabled value="marcus">
      Marcus Webb
    </DropdownItem>
  </DropdownGroup>
);

const people = (
  <>
    <DropdownItem value="aarav">Aarav Mehta</DropdownItem>
    <DropdownItem value="jia">Jia Kim</DropdownItem>
  </>
);

const statuses = (
  <>
    <DropdownItem value="active">Active</DropdownItem>
    <DropdownItem value="hold">On hold</DropdownItem>
    <DropdownItem value="closed">Closed</DropdownItem>
    <DropdownItem disabled value="archived">
      Archived
    </DropdownItem>
  </>
);

// Sizes, item states, and adornments stay together so this catalog section has one anchor.

const SIZES = ['sm', 'md', 'lg', 'xl'] as const;

const SIZE_LABELS: Record<DropdownSize, string> = {
  sm: 'Small',
  md: 'Medium',
  lg: 'Large',
  xl: 'Extra Large',
};

const ITEM_SIZES: { size: DropdownItemSize; label: string }[] = [
  { size: 'lg', label: 'Large' },
  { size: 'sm', label: 'Small' },
];

const INTERACTIONS: { interaction: DropdownItemInteraction; label: string }[] = [
  { interaction: 'default', label: 'Default' },
  { interaction: 'hover', label: 'Hover' },
];

const STATES = [
  { value: 'texas', label: 'Texas' },
  { value: 'california', label: 'California' },
  { value: 'florida', label: 'Florida' },
  { value: 'new-york', label: 'New York' },
];

const ICON_STATES = [
  { value: 'texas', label: 'Texas', icon: MapPinIcon },
  { value: 'california', label: 'California', icon: SunIcon },
  { value: 'florida', label: 'Florida', icon: WavesIcon },
  { value: 'new-york', label: 'New York', icon: Building2Icon },
];

const MANY_ITEMS = Array.from({ length: 40 }, (_, index) => ({
  label: `Item ${index + 1}`,
  value: `item-${index + 1}`,
}));

function PreviewItem({
  interaction,
  size,
}: {
  interaction: DropdownItemInteraction;
  size: DropdownItemSize;
}) {
  return (
    <DropdownItem
      interaction={interaction}
      leftIcon={<MapPinIcon />}
      rightIcon={<ChevronRightIcon />}
      size={size}
      supportingText="supporting text"
    >
      Primary text
    </DropdownItem>
  );
}

function StateField({
  id,
  label,
  loading,
  size,
}: {
  id?: string;
  label: string;
  loading?: boolean;
  size?: DropdownSize;
}) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const [value, setValue] = useState('texas');

  return (
    <div className="flex w-full max-w-[360px] flex-col gap-2">
      <Label htmlFor={fieldId}>{label}</Label>
      <Dropdown id={fieldId} loading={loading} onValueChange={setValue} size={size} value={value}>
        {STATES.map((state) => (
          <DropdownItem key={state.value} value={state.value}>
            {state.label}
          </DropdownItem>
        ))}
      </Dropdown>
    </div>
  );
}

function IconField() {
  const id = useId();
  const [value, setValue] = useState('texas');

  return (
    <div className="flex w-full max-w-[360px] flex-col gap-2">
      <Label htmlFor={id}>State</Label>
      <Dropdown id={id} onValueChange={setValue} value={value}>
        {ICON_STATES.map((state) => {
          const Icon = state.icon;

          return (
            <DropdownItem key={state.value} leftIcon={<Icon />} value={state.value}>
              {state.label}
            </DropdownItem>
          );
        })}
      </Dropdown>
    </div>
  );
}

function RightIconField() {
  const id = useId();
  const [value, setValue] = useState('texas');

  return (
    <div className="flex w-full max-w-[360px] flex-col gap-2">
      <Label htmlFor={id}>State</Label>
      <Dropdown id={id} onValueChange={setValue} value={value}>
        {STATES.map((state) => (
          <DropdownItem
            key={state.value}
            rightIcon={<ChevronRightIcon className="size-icon-lg" />}
            value={state.value}
          >
            {state.label}
          </DropdownItem>
        ))}
      </Dropdown>
    </div>
  );
}

function RadioChipField() {
  const [value, setValue] = useState('shipped');

  return (
    <Dropdown
      aria-label="Status"
      indicator="radio"
      onValueChange={setValue}
      trigger={
        <Chip
          leftAdornment={<Building2Icon />}
          rightIcon={<ChevronDownIcon />}
          selected={value !== 'all'}
          size="lg"
        >
          Status
        </Chip>
      }
      value={value}
    >
      <DropdownItem value="shipped">Shipped</DropdownItem>
      <DropdownItem value="completed">Completed</DropdownItem>
      <DropdownItem value="cancelled">Cancelled</DropdownItem>
    </Dropdown>
  );
}

function InfiniteScrollField() {
  const id = useId();
  const [value, setValue] = useState('item-1');
  const [limit, setLimit] = useState(10);
  const [loadingMore, setLoadingMore] = useState(false);
  const timerRef = useRef(0);
  const items = MANY_ITEMS.slice(0, limit);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  function handleLoadMore() {
    if (loadingMore || limit >= MANY_ITEMS.length) {
      return;
    }

    setLoadingMore(true);
    timerRef.current = window.setTimeout(() => {
      setLimit((current) => Math.min(current + 10, MANY_ITEMS.length));
      setLoadingMore(false);
    }, 400);
  }

  return (
    <div className="flex w-full max-w-[360px] flex-col gap-2">
      <Label htmlFor={id}>Item</Label>
      <Dropdown
        id={id}
        loadingMore={loadingMore}
        onLoadMore={handleLoadMore}
        onValueChange={setValue}
        value={value}
      >
        {items.map((item) => (
          <DropdownItem key={item.value} value={item.value}>
            {item.label}
          </DropdownItem>
        ))}
      </Dropdown>
    </div>
  );
}

export function DropdownSection() {
  const isolated = useIsolatedCase();
  return (
    <ComponentSection
      description="A button styled as the select with a listbox of options, for options that need more than text: avatars, descriptions, groups. The pop-up is opaque white and opens 4px below the trigger."
      id="dropdown"
      title="Dropdown"
    >
      <Example title="Trigger">
        <DsCase id="CustomDropdown-select-closed">
          <Dropdown aria-label="Owner" className={WIDTH} defaultValue="aarav" size="md">
            {people}
          </Dropdown>
        </DsCase>
        <DsCase id="CustomDropdown-select-placeholder">
          <Dropdown aria-label="Owner" className={WIDTH} placeholder="Choose an owner" size="md">
            {people}
          </Dropdown>
        </DsCase>
        <DsCase id="CustomDropdown-select-sm">
          <Dropdown aria-label="Owner" className={WIDTH} defaultValue="aarav" size="sm">
            {people}
          </Dropdown>
        </DsCase>
        <DsCase id="CustomDropdown-select-lg">
          <Dropdown aria-label="Owner" className={WIDTH} defaultValue="aarav" size="lg">
            {people}
          </Dropdown>
        </DsCase>
        <DsCase id="CustomDropdown-select-disabled">
          <Dropdown aria-label="Owner" className={WIDTH} defaultValue="aarav" disabled size="md">
            {people}
          </Dropdown>
        </DsCase>
        <DsCase id="CustomDropdown-select-placeholder-disabled">
          <Dropdown
            aria-label="Owner"
            className={WIDTH}
            disabled
            placeholder="Choose an owner"
            size="md"
          >
            {people}
          </Dropdown>
        </DsCase>
        <DsCase id="CustomDropdown-select-invalid">
          <Dropdown aria-label="Owner" className={WIDTH} defaultValue="aarav" error size="md">
            {people}
          </Dropdown>
        </DsCase>
        <DsCase id="CustomDropdown-select-truncate">
          <Dropdown aria-label="Owner" className="w-[160px]" defaultValue="long" size="md">
            <DropdownItem value="long">Aarav Mehta from the Northside clinic</DropdownItem>
          </Dropdown>
        </DsCase>
      </Example>

      <Example
        title="Trigger states"
        description="Hover, focus and open are forced here with the same colours the live states use."
        contentClassName="items-start overflow-visible"
      >
        {[
          { id: 'default', label: 'Default', props: {} },
          { id: 'hover', label: 'Hover', props: { previewState: 'hover' as const } },
          { id: 'focus', label: 'Focus', props: { previewState: 'focus' as const } },
          { id: 'placeholder', label: 'Placeholder', props: { defaultValue: undefined } },
          { id: 'disabled', label: 'Disabled', props: { disabled: true } },
          { id: 'error', label: 'Error', props: { error: true } },
        ].map((state) => (
          <DsCase id={`CustomDropdown-state-${state.id}`} key={state.id}>
            <div className="flex w-[264px] flex-col gap-2">
              <Label bold>{state.label}</Label>
              <Dropdown
                aria-label={state.label}
                defaultValue={state.id === 'placeholder' ? undefined : 'designer'}
                placeholder="Select a role"
                size="md"
                {...state.props}
              >
                <DropdownItem value="designer">Designer</DropdownItem>
                <DropdownItem value="engineer">Engineer</DropdownItem>
              </Dropdown>
            </div>
          </DsCase>
        ))}
      </Example>

      <Example
        title="Label and value"
        description="A filter-style trigger keeps the label beside the selected value; without a value only the label shows."
        contentClassName="items-start overflow-visible"
      >
        <DsCase id="CustomDropdown-label-closed">
          <Dropdown aria-label="Provider" label="Provider" size="sm">
            <DropdownItem value="a">Aarav Mehta</DropdownItem>
          </Dropdown>
        </DsCase>
        <DsCase id="CustomDropdown-label-value">
          <Dropdown aria-label="Compliance" defaultValue="yellow" label="Compliance" size="sm">
            <DropdownItem value="green">Green</DropdownItem>
            <DropdownItem value="yellow">Yellow</DropdownItem>
          </Dropdown>
        </DsCase>
        <DsCase id="CustomDropdown-label-md">
          <Dropdown aria-label="Compliance" defaultValue="yellow" label="Compliance" size="md">
            <DropdownItem value="green">Green</DropdownItem>
            <DropdownItem value="yellow">Yellow</DropdownItem>
          </Dropdown>
        </DsCase>
      </Example>

      <Example description="Click a field to open its listbox." title="Listbox">
        <DsCase id="CustomDropdown-select-open-rich">
          <div className={OPEN_STAGE}>
            <Dropdown
              aria-label="Owner"
              autoHighlight={false}
              defaultOpen={isolated === 'CustomDropdown-select-open-rich'}
              portal={false}
              defaultValue="aarav"
              size="md"
            >
              {owners}
            </Dropdown>
          </div>
        </DsCase>
        <DsCase id="CustomDropdown-select-open-plain">
          <div className={OPEN_STAGE}>
            <Dropdown
              aria-label="Status"
              autoHighlight={false}
              defaultOpen={isolated === 'CustomDropdown-select-open-plain'}
              portal={false}
              defaultValue="active"
              size="md"
            >
              {statuses}
            </Dropdown>
          </div>
        </DsCase>
      </Example>
      <Example
        title="Dropdown Item"
        description="Large and small, default and hover. Left icon, supporting text, and a chevron are optional."
        contentClassName={['overflow-x-auto', scrollbarClass].join(' ')}
      >
        <div className="grid grid-cols-[auto_repeat(2,minmax(240px,1fr))] items-center gap-x-6 gap-y-6">
          <span />
          {INTERACTIONS.map(({ interaction, label }) => (
            <span key={interaction} className="font-mono text-[12px] text-fg-primary">
              {label}
            </span>
          ))}
          {ITEM_SIZES.map(({ size, label }) => (
            <div key={size} className="contents">
              <span className="font-mono text-[12px] text-fg-primary">{label}</span>
              {INTERACTIONS.map(({ interaction }) => (
                <PreviewItem key={`${size}-${interaction}`} interaction={interaction} size={size} />
              ))}
            </div>
          ))}
        </div>
      </Example>

      <Example
        title="Sizes"
        description="sm, md, lg, xl. Default size is lg, matching Input."
        contentClassName="items-start overflow-visible"
      >
        {SIZES.map((size) => (
          <StateField key={size} label={SIZE_LABELS[size]} size={size} />
        ))}
      </Example>

      <Example
        title="Loading"
        description="Spinner replaces the caret on the right while the first page loads. The menu stays closed."
        contentClassName="items-start overflow-visible"
      >
        <StateField label="State" loading />
      </Example>

      <Example
        title="Infinite scroll"
        description="Scroll to the bottom of a long list to fetch the next page. The spinner replaces the caret in the field while more load."
        contentClassName="w-full flex-col items-stretch overflow-visible"
      >
        <InfiniteScrollField />
      </Example>

      <Example
        title="Simple select"
        description="Input-styled trigger with a caret. Open the menu to choose one option."
        contentClassName="w-full flex-col items-stretch overflow-visible"
      >
        <StateField label="State" />
      </Example>

      <Example
        title="With icons"
        description="Same dropdown. Pass leftIcon on DropdownItem. No extra component."
        contentClassName="w-full flex-col items-stretch overflow-visible"
      >
        <IconField />
      </Example>

      <Example
        title="With right icons"
        description="Pass rightIcon on DropdownItem. It replaces the selected check."
        contentClassName="w-full flex-col items-stretch overflow-visible"
      >
        <RightIconField />
      </Example>

      <Example
        title="Radio indicator"
        description='indicator="radio" shows a radio on the left of each option. Pass trigger for a Chip filter (or any custom control).'
        contentClassName="items-start overflow-visible"
      >
        <RadioChipField />
      </Example>
    </ComponentSection>
  );
}
