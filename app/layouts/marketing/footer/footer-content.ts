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
  'rounded-xs font-label text-body-base font-medium text-neutral-300 uppercase outline-none transition-colors duration-base ease-standard underline decoration-transparent underline-offset-4 hover:text-fg-inverse hover:decoration-current focus-visible:[box-shadow:var(--shadow-focus)] motion-reduce:transition-none';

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

export const INDUSTRY_OPTIONS = [
  { label: 'Healthcare', value: 'healthcare' },
  { label: 'Real Estate', value: 'real-estate' },
  { label: 'Education', value: 'education' },
  { label: 'Supply Chain and Logistics', value: 'supply-chain-logistics' },
  { label: 'Information Technology', value: 'information-technology' },
  { label: 'Other', value: 'other' },
] as const;

export const INTENT_OPTIONS = [
  { label: 'Start a new project', value: 'new-project' },
  { label: 'Product revamp', value: 'product-revamp' },
  { label: 'Discovery workshop', value: 'discovery-workshop' },
  { label: 'Expand my team', value: 'expand-team' },
  { label: 'Other', value: 'other' },
] as const;
