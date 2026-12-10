import { type ReactNode, useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import {
  CountrySelect,
  type CountrySelectOption,
  type CountrySelectSize,
} from '@/shared/ui/country-select';

const SIZES: CountrySelectSize[] = ['sm', 'md', 'lg', 'xl'];

const OPTIONS: CountrySelectOption[] = [
  { label: 'United States', value: 'US' },
  { label: 'Canada', value: 'CA' },
  { label: 'United Kingdom', value: 'GB' },
  { label: 'Germany', value: 'DE' },
];

const STAGE_HEIGHT: Record<CountrySelectSize, string> = {
  sm: 'h-control-sm',
  md: 'h-control-md',
  lg: 'h-control-lg',
  xl: 'h-14',
};

function Stage({ children, size = 'lg' }: { children: ReactNode; size?: CountrySelectSize }) {
  return (
    <div
      className={`flex w-fit items-stretch rounded-md border border-default bg-bg-raised px-3 ${STAGE_HEIGHT[size]}`}
    >
      {children}
    </div>
  );
}

function Picker({
  defaultValue = 'US',
  options = OPTIONS,
  size = 'lg',
  ...props
}: {
  defaultValue?: string;
  disabled?: boolean;
  options?: CountrySelectOption[];
  readOnly?: boolean;
  size?: CountrySelectSize;
}) {
  const [value, setValue] = useState<string | undefined>(defaultValue);

  return (
    <Stage size={size}>
      <CountrySelect {...props} onChange={setValue} options={options} size={size} value={value} />
    </Stage>
  );
}

export function CountrySelectSection() {
  return (
    <ComponentSection
      description="The country picker inside Phone Input: flag and calling code as one trigger that opens a listbox (combobox role). Sizes sm to xl set the flag and text size. With one country, read-only or disabled it is a plain prefix with no menu."
      id="country-select"
      title="Country Select"
    >
      <Example
        contentClassName="items-start overflow-visible"
        description="sm 16 flag, md 20, lg 24, xl 24. Default size is lg. Click the trigger or press Arrow Down to open the list."
        title="Sizes"
      >
        {SIZES.map((size) => (
          <DsCase id={`CountrySelect-size-${size}`} key={size}>
            <div className="flex flex-col items-start gap-2">
              <span className="text-body-sm text-fg-secondary">{size}</span>
              <Picker size={size} />
            </div>
          </DsCase>
        ))}
      </Example>

      <Example
        contentClassName="items-start overflow-visible"
        description="The selected country follows the value. Arrow keys move through the list, Home and End jump, Enter or Space picks, Escape closes."
        title="Other countries"
      >
        {(['CA', 'GB', 'DE'] as const).map((country) => (
          <DsCase id={`CountrySelect-value-${country}`} key={country}>
            <Picker defaultValue={country} />
          </DsCase>
        ))}
      </Example>

      <Example
        contentClassName="items-start overflow-visible"
        description="One option, or readOnly: a static prefix with no trigger. disabled keeps the trigger and mutes it. No value shows an empty flag and no code."
        title="Static, disabled and empty"
      >
        <DsCase id="CountrySelect-single">
          <Picker options={OPTIONS.slice(0, 1)} />
        </DsCase>
        <DsCase id="CountrySelect-readonly">
          <Picker readOnly />
        </DsCase>
        <DsCase id="CountrySelect-disabled">
          <Picker disabled />
        </DsCase>
        <DsCase id="CountrySelect-empty">
          <Stage>
            <CountrySelect onChange={() => undefined} options={OPTIONS} size="lg" />
          </Stage>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
