export interface AiIndustryPhoto {
  className?: string;
  height: number;
  src: string;
  width: number;
}

export interface AiIndustry {
  description: string;
  id: string;
  photo: AiIndustryPhoto;
  title: string;
}

export const AI_INDUSTRY_COPY = {
  arrowLabels: { next: 'Next industry', previous: 'Previous industry' },
  listLabel: 'Industries',
  title: 'AI in Your Industry',
} as const;

/** Number of industries visible as columns at once; the strip shows a window over the full list. */
export const AI_INDUSTRY_WINDOW = 4;

export const AI_INDUSTRIES: readonly AiIndustry[] = [
  {
    description:
      'Automate clinical documentation, streamline patient-provider matching, and predict medication reorders across digital healthcare platforms.',
    id: 'healthcare',
    photo: {
      className: 'object-right',
      height: 768,
      src: '/images/ai/industry-healthcare.webp',
      width: 1376,
    },
    title: 'Healthcare',
  },
  {
    description:
      'Build intelligent learning platforms that personalize test preparation, automate assessments, and deliver actionable student performance insights.',
    id: 'education',
    photo: { height: 1281, src: '/images/ai/industry-education.webp', width: 1920 },
    title: 'Education',
  },
  {
    description:
      'Automate property showing coordination and booking workflows, helping brokerages manage appointments and offers through one centralized platform.',
    id: 'real-estate',
    photo: { height: 1071, src: '/images/ai/industry-real-estate.webp', width: 1920 },
    title: 'Real Estate',
  },
  {
    description:
      'Streamline order fulfillment by automating shipment management, coordinating carriers, and processing claims across complex supply chain operations.',
    id: 'supply-chain',
    photo: { height: 1280, src: '/images/ai/industry-supply-chain.webp', width: 1920 },
    title: 'Supply Chain',
  },
  {
    description:
      'Streamline underwriting, automate document-heavy workflows, and accelerate claims adjudication.',
    id: 'insurance',
    photo: { height: 1280, src: '/images/ai/industry-insurance.webp', width: 1920 },
    title: 'Insurance',
  },
  {
    description:
      'Track shipments across carriers, synchronize delivery timelines, and automate exception resolution, rerouting, and reshipment workflows.',
    id: 'logistics',
    photo: { height: 1280, src: '/images/ai/industry-logistics.webp', width: 1920 },
    title: 'Logistics & Transportation',
  },
  {
    description:
      'Personalize product recommendations, forecast demand, detect payment fraud, and automate returns and inventory management.',
    id: 'ecommerce',
    photo: { height: 1013, src: '/images/ai/industry-ecommerce.webp', width: 1920 },
    title: 'E-commerce',
  },
];
