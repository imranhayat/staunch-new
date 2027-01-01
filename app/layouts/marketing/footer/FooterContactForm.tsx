import { useForm } from '@tanstack/react-form';
import { useState } from 'react';
import { Link } from 'react-router';

import { FormInput } from '@/shared/lib/FormInput';
import { FormTextarea } from '@/shared/lib/FormTextarea';
import { emailSchema, fullNameSchema, requiredText } from '@/shared/lib/schemas';
import { CtaButton } from '@/shared/motion/button';
import { BorderLight } from '@/shared/motion/loop';

import { FORM_COPY, INDUSTRY_OPTIONS, INTENT_OPTIONS } from './footer-content';
import { FooterContactSuccess } from './FooterContactSuccess';
import { FooterSelectField } from './FooterSelectField';
import { SiteField } from './SiteField';

const DETAILS_MAX_LENGTH = 2000;
const SUBMIT_DELAY_MS = 900;

const defaultValues = {
  details: '',
  email: '',
  industry: '',
  intent: '',
  name: '',
};

function detailsValidator({ value }: { value: string }) {
  return value.length > DETAILS_MAX_LENGTH
    ? `Must be ${DETAILS_MAX_LENGTH} characters or fewer`
    : undefined;
}

export function FooterContactForm() {
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const form = useForm({
    defaultValues,
    onSubmit: async ({ value }) => {
      await new Promise((resolve) => {
        window.setTimeout(resolve, SUBMIT_DELAY_MS);
      });
      setSubmittedName(value.name.trim());
    },
  });

  return (
    <BorderLight
      className="rounded-2xl bg-neutral-450-a11 shadow-ring backdrop-blur-3xl"
      data-surface="site-form"
    >
      {submittedName === null ? (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            void form.handleSubmit();
          }}
        >
          <p className="px-6 py-6 text-body-lg font-medium sm:px-8">{FORM_COPY.intro}</p>
          <div className="flex flex-col gap-3 px-6 sm:px-8">
            <SiteField label="Name">
              <FormInput
                autoComplete="name"
                form={form}
                label="Name"
                name="name"
                placeholder="Your full name"
                showLabel={false}
                validate={fullNameSchema}
              />
            </SiteField>
            <SiteField label="Email">
              <FormInput
                autoComplete="email"
                form={form}
                label="Email"
                name="email"
                placeholder="name@company.com"
                showLabel={false}
                type="email"
                validate={emailSchema}
              />
            </SiteField>
            <SiteField
              label="Which industry does your business operate in?"
              phoneLabel="Your industry"
            >
              <FooterSelectField
                form={form}
                label="Which industry does your business operate in?"
                name="industry"
                options={INDUSTRY_OPTIONS}
                placeholder="Select your industry"
                validate={requiredText('Please choose an industry')}
              />
            </SiteField>
            <SiteField label="What are you looking for?">
              <FooterSelectField
                form={form}
                label="What are you looking for?"
                name="intent"
                options={INTENT_OPTIONS}
                placeholder="Select an option"
                validate={requiredText('Please choose an option')}
              />
            </SiteField>
            <SiteField label="Project Details" tall>
              <FormTextarea
                form={form}
                label="Project Details"
                name="details"
                placeholder="Briefly describe your project goals, workflows, or compliance needs here..."
                showLabel={false}
                validate={detailsValidator}
              />
            </SiteField>
          </div>
          <div className="mt-8 h-px bg-neutral-250-a45" />
          <div className="flex flex-col gap-4 px-6 pt-6 pb-6 sm:flex-row sm:items-center sm:gap-8 sm:px-8">
            <p className="flex-1 text-body-lg">
              {FORM_COPY.terms.lead}{' '}
              <Link
                className="rounded-xs text-white underline underline-offset-4 outline-none focus-visible:[box-shadow:var(--shadow-focus)]"
                to={FORM_COPY.terms.href}
              >
                {FORM_COPY.terms.link}
              </Link>
              .
            </p>
            <form.Subscribe selector={(state) => state.isSubmitting}>
              {(isSubmitting) => (
                <CtaButton
                  busy={isSubmitting}
                  className="px-6 [--_h:var(--size-control-lg)] max-sm:w-full max-sm:px-4"
                  disabled={isSubmitting}
                  size="lg"
                  type="submit"
                  variant="site-primary"
                >
                  {FORM_COPY.action}
                </CtaButton>
              )}
            </form.Subscribe>
          </div>
        </form>
      ) : (
        <FooterContactSuccess
          name={submittedName}
          onReset={() => {
            form.reset();
            setSubmittedName(null);
          }}
        />
      )}
    </BorderLight>
  );
}
