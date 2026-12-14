export const FOOTER_COPY = {
  address: ['5900 Balcones Drive,', 'Suite 100, Austin, TX 78731, USA'],
  addressLabel: 'Address',
  followLabel: 'Follow us',
  linksLabel: 'Links',
  /** Cycled in the heading, one at a time. */
  titleAccent: ['Healthtech', 'Proptech', 'Edtech'],
  titleLead: 'Building the Next',
  titleTail: 'Product?',
} as const;

export const FOOTER_LINK_CLASS =
  'rounded-xs font-site-mono text-site-label-sm font-medium text-site-text-light uppercase outline-none transition-colors duration-base ease-standard underline decoration-transparent underline-offset-4 hover:text-fg-inverse hover:decoration-current focus-visible:[box-shadow:var(--shadow-focus)] motion-reduce:transition-none';

export const SOCIAL_LINKS = [
  { href: 'https://www.facebook.com/staunchllc', label: 'Facebook', name: 'facebook' },
  { href: 'https://www.instagram.com/_staunchglobal/', label: 'Instagram', name: 'instagram' },
  { href: 'https://www.youtube.com/@staunchglobal', label: 'YouTube', name: 'youtube' },
  { href: 'https://www.linkedin.com/company/staunchglobal/', label: 'LinkedIn', name: 'linkedin' },
] as const;

export const FORM_COPY = {
  action: 'Book Discovery Call',
  detailsPlaceholder: 'Briefly describe your project goals, workflows, or compliance needs here...',
  followUp: "We'll reach out within 24 hours to schedule your call.",
  intro: "No pitch decks, no pressure. Tell us where you are and we'll share how we can help.",
  success: {
    action: 'Send another message',
    description: "We'll reach out within 24 hours to schedule your call.",
    title: 'Thanks, we got your message.',
  },
  terms: {
    href: '/privacy-policy',
    lead: 'By submitting, you agree to our',
    link: 'terms of service',
  },
} as const;

export const PLATFORM_OPTIONS = [
  { label: 'Telehealth / GLP-1', value: 'telehealth' },
  { label: 'HRT / TRT / Peptides', value: 'hrt' },
  { label: 'CCM / RPM / Care Mgmt', value: 'care-management' },
  { label: 'EHR Interoperability (FHIR/HL7)', value: 'ehr-interoperability' },
  { label: 'Healthcare Marketplace', value: 'marketplace' },
  { label: 'Custom Architecture', value: 'custom' },
] as const;

export const TIMELINE_OPTIONS = [
  { label: 'ASAP (< 60 Days MVP)', value: 'asap' },
  { label: '2 to 3 months', value: 'two-three-months' },
  { label: '3 to 6 months', value: 'three-six-months' },
  { label: 'Just exploring', value: 'exploring' },
] as const;
