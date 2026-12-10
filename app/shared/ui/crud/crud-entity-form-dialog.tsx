import * as React from 'react';

import { getMessageString } from '@/shared/lib/getMessageString';

import { CrudFormDialog } from './crud-form-dialog';
import {
  CrudFormFields,
  emptyValuesFromFields,
  validateCrudField,
  validateCrudFields,
} from './crud-form-fields';
import type { CrudFieldDef } from './types';

export type CrudEntityFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  submitLabel?: string;
  fields: CrudFieldDef[];
  initialValues?: Record<string, string>;
  onSubmit: (values: Record<string, string>) => Promise<void> | void;
};

export function CrudEntityFormDialog({
  open,
  onOpenChange,
  title,
  description,
  submitLabel,
  fields,
  initialValues,
  onSubmit,
}: CrudEntityFormDialogProps) {
  const [values, setValues] = React.useState<Record<string, string>>(() => ({
    ...emptyValuesFromFields(fields),
    ...initialValues,
  }));
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const [prevOpen, setPrevOpen] = React.useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setValues({ ...emptyValuesFromFields(fields), ...initialValues });
      setFieldErrors({});
      setFormError(null);
      setSubmitting(false);
    }
  }

  function revalidateField(name: string, value: string) {
    const field = fields.find((item) => item.name === name);
    if (!field) return;
    const message = validateCrudField(field, value);
    setFieldErrors((prev) => {
      if (!message && !(name in prev)) return prev;
      const next = { ...prev };
      if (message) next[name] = message;
      else delete next[name];
      return next;
    });
  }

  return (
    <CrudFormDialog
      description={description}
      error={formError}
      onOpenChange={onOpenChange}
      onSubmit={async () => {
        const errors = validateCrudFields(fields, values);
        setFieldErrors(errors);
        if (Object.keys(errors).length) return;

        setSubmitting(true);
        setFormError(null);
        try {
          await onSubmit(values);
          onOpenChange(false);
        } catch (err) {
          setFormError(getMessageString(err, 'Something went wrong. Please try again.'));
        } finally {
          setSubmitting(false);
        }
      }}
      open={open}
      submitLabel={submitLabel}
      submitting={submitting}
      title={title}
    >
      <CrudFormFields
        errors={fieldErrors}
        fields={fields}
        onChange={(name, value) => {
          setValues((prev) => ({ ...prev, [name]: value }));
          // An error that is showing is re-checked on every change, so it clears as soon as the value is valid.
          if (fieldErrors[name]) revalidateField(name, value);
        }}
        onFieldBlur={(name) => revalidateField(name, values[name] ?? '')}
        values={values}
      />
    </CrudFormDialog>
  );
}
