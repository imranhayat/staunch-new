import { FormControlField } from '@/shared/lib/FormControlField';
import type { FormFieldValidator, FormHost } from '@/shared/lib/formTypes';
import { Dropdown, DropdownItem } from '@/shared/ui/dropdown';

type Option = { label: string; value: string };

type FooterSelectFieldProps = {
  disabled?: boolean;
  form: FormHost;
  label: string;
  name: string;
  options: readonly Option[];
  validate: FormFieldValidator;
};

/** Site-form dropdown: the panel is drawn in place so it stays inside the dark-glass surface scope. */
export function FooterSelectField({
  disabled = false,
  form,
  label,
  name,
  options,
  validate,
}: FooterSelectFieldProps) {
  return (
    <FormControlField<string> form={form} label={label} name={name} validate={validate}>
      {({ error, handleBlur, handleChange, id, value }) => (
        <Dropdown
          aria-invalid={Boolean(error)}
          disabled={disabled}
          error={Boolean(error)}
          id={id}
          onBlur={handleBlur}
          onValueChange={handleChange}
          portal={false}
          size="lg"
          value={value || undefined}
        >
          {options.map((option) => (
            <DropdownItem key={option.value} value={option.value}>
              {option.label}
            </DropdownItem>
          ))}
        </Dropdown>
      )}
    </FormControlField>
  );
}
