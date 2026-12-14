import { useForm } from '@tanstack/react-form';
import { useState } from 'react';
import { Link } from 'react-router';

import { FormInput } from '@/shared/lib/FormInput';
import { FormTextarea } from '@/shared/lib/FormTextarea';
import { emailSchema, fullNameSchema, requiredText } from '@/shared/lib/schemas';
import { CtaButton } from '@/shared/motion/button';
import { BorderLight } from '@/shared/motion/loop';

import { FORM_COPY, PLATFORM_OPTIONS, TIMELINE_OPTIONS } from './footer-content';
import { FooterContactSuccess } from './FooterContactSuccess';
import { FooterSelectField } from './FooterSelectField';

const DETAILS_MAX_LENGTH = 2000;
const SUBMIT_DELAY_MS = 900;

const defaultValues = {
  details: '',
  email: '',
  name: '',
  platform: PLATFORM_OPTIONS[0].value as string,
  timeline: TIMELINE_OPTIONS[0].value as string,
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
      className="rounded-[24px] bg-site-form-card shadow-site-form backdrop-blur-site-form"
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
          <p className="px-6 py-6 font-site-heading text-site-heading-md font-semibold sm:px-8">
            {FORM_COPY.intro}
          </p>
          <div className="flex flex-col gap-5 px-6 sm:px-8">
            <FormInput
              autoComplete="name"
              form={form}
              label="Name"
              name="name"
              placeholder="Your full name"
              validate={fullNameSchema}
            />
            <FormInput
              autoComplete="email"
              form={form}
              label="Email"
              name="email"
              placeholder="name@company.com"
              type="email"
              validate={emailSchema}
            />
            <FooterSelectField
              form={form}
              label="What type of platform are you building?"
              name="platform"
              options={PLATFORM_OPTIONS}
              validate={requiredText('Please choose a platform')}
            />
            <FooterSelectField
              form={form}
              label="Target Launch Timeline"
              name="timeline"
              options={TIMELINE_OPTIONS}
              validate={requiredText('Please choose a timeline')}
            />
            <FormTextarea
              form={form}
              label="Project Details"
              name="details"
              placeholder={FORM_COPY.detailsPlaceholder}
              validate={detailsValidator}
            />
            <p className="text-site-body text-site-text-light">
              {FORM_COPY.terms.lead}{' '}
              <Link
                className="rounded-xs text-fg-inverse underline underline-offset-4 outline-none focus-visible:[box-shadow:var(--shadow-focus)]"
                to={FORM_COPY.terms.href}
              >
                {FORM_COPY.terms.link}
              </Link>
              .
            </p>
          </div>
          <div className="mt-[30px] h-px bg-site-divider" />
          <div className="flex flex-col gap-4 px-6 pt-[30px] pb-8 sm:flex-row sm:items-center sm:gap-8 sm:px-[30px]">
            <p className="flex-1 text-site-body font-medium">{FORM_COPY.followUp}</p>
            <form.Subscribe selector={(state) => state.isSubmitting}>
              {(isSubmitting) => (
                <CtaButton
                  busy={isSubmitting}
                  className="px-6 [--_h:48px] max-sm:w-full max-sm:px-4"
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
