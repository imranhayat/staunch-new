import { useId, useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Avatar } from '@/shared/ui/avatar';
import { Combobox, ComboboxItem } from '@/shared/ui/combobox';
import { Field } from '@/shared/ui/input';
import { InputHelper } from '@/shared/ui/input/input-helper';
import { Label } from '@/shared/ui/label';

const PEOPLE = [
  { email: 'aarav@staunch.co', initials: 'AM', name: 'Aarav Mehta', value: 'aarav' },
  { email: 'marcus@staunch.co', initials: 'MW', name: 'Marcus Webb', value: 'marcus' },
  { email: 'sofia@staunch.co', initials: 'SA', name: 'Sofía Alvarez', value: 'sofia' },
  { email: 'jia@staunch.co', initials: 'JK', name: 'Jia Kim', value: 'jia' },
];

const PROJECTS = [
  { name: 'Brand refresh', value: 'brand-refresh' },
  { name: 'Brand guidelines', value: 'brand-guidelines' },
  { name: 'Design tokens', value: 'design-tokens' },
];

function renderPeople() {
  return PEOPLE.map((person) => (
    <ComboboxItem
      key={person.value}
      leftIcon={<Avatar size="sm">{person.initials}</Avatar>}
      supportingText={person.email}
      value={person.value}
    >
      {person.name}
    </ComboboxItem>
  ));
}

type PeopleFieldProps = {
  defaultOpen?: boolean;
  defaultValue?: string;
  disabled?: boolean;
  error?: boolean;
  helper?: string;
  loading?: boolean;
  onCreate?: (query: string) => void;
  previewState?: 'focus' | 'hover';
  query?: string;
  size?: 'sm' | 'md' | 'lg';
};

function PeopleField({
  defaultOpen,
  defaultValue,
  disabled,
  error,
  helper,
  label = 'Assignee',
  size = 'md',
  ...props
}: PeopleFieldProps & { label?: string }) {
  const id = useId();

  return (
    <Field className="w-[264px]">
      <Label bold htmlFor={id}>
        {label}
      </Label>
      <Combobox
        defaultOpen={defaultOpen}
        defaultValue={defaultValue}
        disabled={disabled}
        error={error}
        id={id}
        placeholder="Search people"
        portal={false}
        size={size}
        {...props}
      >
        {renderPeople()}
      </Combobox>
      {helper ? (
        <InputHelper id={`${id}-helper`} invalid={error}>
          {helper}
        </InputHelper>
      ) : null}
    </Field>
  );
}

function OpenStage({ children }: { children: React.ReactNode }) {
  return <div className="min-h-[220px] w-[264px]">{children}</div>;
}

function ReviewersField({ defaultOpen, query }: { defaultOpen?: boolean; query?: string }) {
  const id = useId();
  const [value, setValue] = useState(['aarav', 'jia']);

  return (
    <Field className="w-[264px]">
      <Label bold htmlFor={id}>
        Reviewers
      </Label>
      <Combobox
        defaultOpen={defaultOpen}
        id={id}
        multiple
        onValueChange={setValue}
        placeholder="Add reviewers"
        portal={false}
        query={query}
        size="md"
        value={value}
      >
        {renderPeople()}
      </Combobox>
      {defaultOpen ? null : (
        <InputHelper icon={null} id={`${id}-helper`}>
          They are notified when the draft is ready.
        </InputHelper>
      )}
    </Field>
  );
}

function LiveField() {
  const id = useId();
  const [value, setValue] = useState('aarav');

  return (
    <Field className="w-[264px]">
      <Label bold htmlFor={id}>
        Interactive
      </Label>
      <Combobox
        id={id}
        onValueChange={setValue}
        placeholder="Search people"
        size="md"
        value={value}
      >
        {renderPeople()}
      </Combobox>
    </Field>
  );
}

export function ComboboxDemo() {
  return (
    <ComponentSection
      description="A searchable select: the search icon, the typed text and a caret live in the field itself. Typing filters the options and bolds the match; rows can carry an avatar and an email. Sizes sm 32, md 40, lg 48. Hover steps the edge to border-strong, focus is the purple edge plus ring, error is the danger edge plus ring and a message."
      id="combobox"
      title="Combobox"
    >
      <Example title="States" contentClassName="items-start gap-8">
        <DsCase id="Combobox-default">
          <PeopleField />
        </DsCase>
        <DsCase id="Combobox-hover">
          <PeopleField previewState="hover" />
        </DsCase>
        <DsCase id="Combobox-focus">
          <PeopleField previewState="focus" />
        </DsCase>
        <DsCase id="Combobox-filled">
          <PeopleField defaultValue="aarav" />
        </DsCase>
        <DsCase id="Combobox-disabled">
          <PeopleField disabled />
        </DsCase>
        <DsCase id="Combobox-error">
          <PeopleField error helper="Choose someone from the list." />
        </DsCase>
      </Example>

      <Example title="Sizes" description="32 / 40 / 48." contentClassName="items-start gap-8">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <DsCase id={`Combobox-size-${size}`} key={size}>
            <PeopleField label={size.toUpperCase()} size={size} />
          </DsCase>
        ))}
      </Example>

      <Example
        title="Open"
        description="Typing filters; matching text is bold; one option is keyboard-active."
        contentClassName="items-start gap-8"
      >
        <DsCase id="Combobox-open-filtered">
          <OpenStage>
            <PeopleField defaultOpen query="ma" />
          </OpenStage>
        </DsCase>
        <DsCase id="Combobox-open-empty">
          <OpenStage>
            <PeopleField defaultOpen query="zzz" />
          </OpenStage>
        </DsCase>
      </Example>

      <Example title="Create and load" contentClassName="items-start gap-8">
        <DsCase id="Combobox-create">
          <OpenStage>
            <Field className="w-[264px]">
              <Label bold>Project</Label>
              <Combobox
                aria-label="Project"
                defaultOpen
                onCreate={() => undefined}
                placeholder="Search projects"
                portal={false}
                query="Brand"
                size="md"
              >
                {PROJECTS.map((project) => (
                  <ComboboxItem key={project.value} value={project.value}>
                    {project.name}
                  </ComboboxItem>
                ))}
              </Combobox>
            </Field>
          </OpenStage>
        </DsCase>
        <DsCase id="Combobox-loading">
          <OpenStage>
            <PeopleField defaultOpen loading query="des" />
          </OpenStage>
        </DsCase>
      </Example>

      <Example
        title="Multiple"
        description="Chips sit inside the field; Backspace on an empty input removes the last one."
        contentClassName="items-start gap-8"
      >
        <DsCase id="Combobox-multiple">
          <ReviewersField />
        </DsCase>
        <DsCase id="Combobox-multiple-open">
          <OpenStage>
            <ReviewersField defaultOpen query="so" />
          </OpenStage>
        </DsCase>
      </Example>

      <Example title="Interactive" description="Click, type, use the arrow keys.">
        <LiveField />
      </Example>
    </ComponentSection>
  );
}
