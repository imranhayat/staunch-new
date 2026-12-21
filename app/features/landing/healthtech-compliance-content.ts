import type { FolderDropItem } from '@/shared/motion/scroll';

const IMAGES = '/images/healthtech';

export const COMPLIANCE_COPY = {
  description: 'Every safeguard HIPAA requires, built-in before we write a line of code.',
  title: 'Compliance that holds up',
} as const;

/** Badge art (glow included) is 560px wide at 2x. Poses are in the 1440 x 1660 drawing the folder drop is built on. */
export const COMPLIANCE_BADGES: readonly FolderDropItem[] = [
  {
    alt: 'AICPA SOC',
    delay: 0,
    from: { rotate: 0, x: 773, y: 574 },
    id: 'soc',
    size: 452,
    src: `${IMAGES}/badge-soc.webp`,
    to: { rotate: 0, x: 720, y: 1374 },
  },
  {
    alt: 'HIPAA compliant',
    delay: 0.07,
    from: { rotate: -15, x: 418, y: 384 },
    id: 'hipaa',
    size: 491,
    src: `${IMAGES}/badge-hipaa.webp`,
    to: { rotate: -9, x: 647, y: 1258 },
  },
  {
    alt: 'HL7 and FHIR proficient',
    delay: 0.14,
    from: { rotate: 23.15, x: 1088, y: 390 },
    id: 'hl7',
    size: 506,
    src: `${IMAGES}/badge-hl7.webp`,
    to: { rotate: 9, x: 791, y: 1293 },
  },
  {
    alt: 'DirectTrust and HITRUST',
    delay: 0.21,
    from: { rotate: 0, x: 745, y: 232 },
    id: 'hitrust',
    size: 452,
    src: `${IMAGES}/badge-hitrust.webp`,
    to: { rotate: 0, x: 719, y: 1278 },
  },
];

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
