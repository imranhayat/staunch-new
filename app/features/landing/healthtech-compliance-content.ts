const IMAGES = '/images/healthtech';

export const COMPLIANCE_COPY = {
  description: 'Every safeguard HIPAA requires, built-in before we write a line of code',
  title: 'Compliance that holds up',
} as const;

export interface ComplianceBadge {
  alt: string;
  id: string;
  src: string;
}

/** Badge art is 560px wide at 2x; glow included. */
export const COMPLIANCE_BADGES: readonly ComplianceBadge[] = [
  { alt: 'HIPAA compliant', id: 'hipaa', src: `${IMAGES}/badge-hipaa.webp` },
  { alt: 'HITRUST certified', id: 'hitrust', src: `${IMAGES}/badge-hitrust.webp` },
  { alt: 'HL7 and FHIR proficient', id: 'hl7', src: `${IMAGES}/badge-hl7.webp` },
  { alt: 'AICPA SOC', id: 'soc', src: `${IMAGES}/badge-soc.webp` },
];

export const COMPLIANCE_FOLDER = {
  alt: '',
  height: 478,
  src: `${IMAGES}/folder.webp`,
  width: 567,
} as const;

export type ComplianceCardId = 'audit' | 'baa' | 'phi' | 'rbac' | 'routing';

export interface ComplianceCardContent {
  description: string;
  id: ComplianceCardId;
  title: string;
}

export const COMPLIANCE_CARDS: readonly ComplianceCardContent[] = [
  {
    description: 'Patient data encrypted at rest and in transit.',
    id: 'phi',
    title: 'Encrypted PHI storage',
  },
  {
    description: 'Nurses, doctors, admins, and patients each see only what their role requires.',
    id: 'rbac',
    title: 'Rolebased access control (RBAC)',
  },
  {
    description: 'Signed with every client whose PHI we touch, as HIPAA requires.',
    id: 'baa',
    title: 'Business Associate Agreements (BAAs)',
  },
  {
    description: 'Every access to patient data is logged and reviewable.',
    id: 'audit',
    title: 'Audit logging',
  },
  {
    description: 'Built for multi-state pharmacy and compliance requirements.',
    id: 'routing',
    title: 'Secure Rx & patient-data routing',
  },
];
