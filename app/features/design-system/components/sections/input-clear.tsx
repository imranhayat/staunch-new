import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { SearchIcon } from '@/shared/ui/icons';
import { Input } from '@/shared/ui/input';
import { InputClear } from '@/shared/ui/input-clear';

function Stage({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <DsCase id={id}>
      <div className="w-80">{children}</div>
    </DsCase>
  );
}

export function InputClearSection() {
  return (
    <ComponentSection
      description="Round 20px clear button with an x glyph, the last child of a search field once it holds text. Hover fills it brand-subtle, press scales it down, focus-visible shows the focus ring. It is a plain button: the owner clears the value."
      id="input-clear"
      title="Input Clear"
    >
      <Example title="Standalone" contentClassName="items-start">
        <DsCase id="InputClear-default">
          <InputClear />
        </DsCase>
        <DsCase id="InputClear-label">
          <InputClear aria-label="Clear patient name" />
        </DsCase>
        <DsCase id="InputClear-disabled">
          <InputClear disabled />
        </DsCase>
      </Example>

      <Example
        title="In a field"
        description="Passed as rightIcon of an input, so the container aligns it."
        contentClassName="items-start"
      >
        {(['sm', 'md'] as const).map((size) => (
          <Stage id={`InputClear-field-${size}`} key={size}>
            <Input
              aria-label="Search members"
              defaultValue="Aarav"
              leftIcon={<SearchIcon />}
              rightIcon={<InputClear />}
              size={size}
              type="search"
            />
          </Stage>
        ))}
      </Example>
    </ComponentSection>
  );
}
