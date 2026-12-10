import { Dropdown, DropdownItem } from '@/shared/ui/dropdown';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Textarea } from '@/shared/ui/textarea';
import { Typography } from '@/shared/ui/Typography';

import type { CrudFieldDef } from './types';

export function validateCrudField(field: CrudFieldDef, rawValue: string): string | undefined {
  const raw = rawValue ?? '';
  if (field.required && !raw.trim()) {
    return `${field.label} is required`;
  }
  if (field.maxLength != null && raw.length > field.maxLength) {
    return `${field.label} must be ${field.maxLength} characters or fewer`;
  }
  return undefined;
}

export function validateCrudFields(
  fields: CrudFieldDef[],
  values: Record<string, string>,
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const field of fields) {
    const message = validateCrudField(field, values[field.name] ?? '');
    if (message) errors[field.name] = message;
  }
  return errors;
}

export function emptyValuesFromFields(fields: CrudFieldDef[]): Record<string, string> {
  return Object.fromEntries(
    fields.map((field) => [
      field.name,
      field.type === 'select' ? (field.options?.[0]?.value ?? '') : '',
    ]),
  );
}

export type CrudFormFieldsProps = {
  fields: CrudFieldDef[];
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
  /** Called when a text field loses focus, so the owner can validate that one field. */
  onFieldBlur?: (name: string) => void;
  errors?: Record<string, string>;
  idPrefix?: string;
};

export function CrudFormFields({
  fields,
  values,
  onChange,
  onFieldBlur,
  errors = {},
  idPrefix = 'crud-field',
}: CrudFormFieldsProps) {
  return (
    <div className="flex flex-col gap-4">
      {fields.map((field) => {
        const id = `${idPrefix}-${field.name}`;
        const error = errors[field.name];
        const value = values[field.name] ?? '';

        return (
          <div key={field.name} className="flex flex-col gap-1.5">
            <Label error={Boolean(error)} htmlFor={id} required={field.required}>
              {field.label}
            </Label>
            {field.type === 'textarea' ? (
              <Textarea
                aria-invalid={Boolean(error)}
                aria-required={field.required || undefined}
                error={Boolean(error)}
                helperText={error}
                id={id}
                maxLength={field.maxLength}
                onBlur={() => onFieldBlur?.(field.name)}
                onChange={(event) => onChange(field.name, event.target.value)}
                placeholder={field.placeholder}
                rows={4}
                value={value}
              />
            ) : null}
            {field.type === 'select' ? (
              <Dropdown
                aria-invalid={Boolean(error)}
                error={Boolean(error)}
                id={id}
                onValueChange={(next) => onChange(field.name, next)}
                placeholder="Select"
                value={value}
              >
                {(field.options ?? []).map((option) => (
                  <DropdownItem key={option.value} value={option.value}>
                    {option.label}
                  </DropdownItem>
                ))}
              </Dropdown>
            ) : null}
            {field.type === 'select' && error ? (
              <Typography className="text-fg-danger" variant="caption">
                {error}
              </Typography>
            ) : null}
            {field.type !== 'textarea' && field.type !== 'select' ? (
              <Input
                aria-invalid={Boolean(error)}
                aria-required={field.required || undefined}
                error={Boolean(error)}
                helperText={error}
                id={id}
                maxLength={field.maxLength}
                onBlur={() => onFieldBlur?.(field.name)}
                onChange={(event) => onChange(field.name, event.target.value)}
                placeholder={field.placeholder}
                value={value}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
