export const OPPORTUNITIES_COPY = {
  description:
    'A few of the many business areas where we implement AI, from the data you already have to the work your teams do every day.',
  id: 'ai-opportunities',
  title: 'AI Opportunities in Your Business.',
} as const;

export const OPPORTUNITY_TITLES = {
  buyBox: 'AI-Powered Buy-Box Analysis',
  medication: 'Smart Medication Reorder',
  provider: 'Intelligent Provider Matching',
  repair: 'Predictive Repair Cost Estimation',
  soap: 'Autonomous SOAP Notes Generation',
  supplyChain: 'Supply Chain Operations',
} as const;

/** Shown over the frosted scrim of each card. */
export const OPPORTUNITY_DESCRIPTIONS = {
  buyBox:
    'Evaluate properties against your criteria; price, location, yield; surfacing high-potential deals before competitors do.',
  medication:
    'Predict when a patient is due for their next refill based on treatment cycle, prompting timely reorders and reducing missed doses.',
  provider:
    'Automatically assigns each patient to the right provider based on location, specialty, and availability, so intakes get routed for clinical review within hours.',
  repair:
    'Turn a home inspection report into an itemized, priced repair estimate within 24 hours, giving buyers real numbers to negotiate with instead of guesses.',
  soap: 'Convert patient-provider conversations into structured SOAP notes, helping clinicians reduce documentation time and focus more on patient care.',
  supplyChain:
    'Help manufacturers, distributors, and 3PL providers manage bulk orders and claims while reducing errors, delays, and costly exceptions across the order lifecycle.',
} as const;

export interface SoapRow {
  done: boolean;
  label: string;
  value: string;
}

export const SOAP_NOTE = {
  completedLabel: '3 OF 4 COMPLETED',
  doneCount: 3,
  openCount: 1,
  percent: 75,
  actions: {
    aiReport: { label: 'AI Report', value: 'Coding suggestions: 3' },
    recording: { label: 'Recording', value: '12:04' },
    signAndSend: 'Sign & send to EHR',
  },
  rows: [
    { done: true, label: 'Subjective', value: 'Chest tightness' },
    { done: true, label: 'Objective', value: 'BP 128/82' },
    { done: true, label: 'Assessment', value: 'Muscle strain' },
    { done: false, label: 'Plan', value: 'Ibuprofen 400 mg' },
  ] satisfies readonly SoapRow[],
  title: 'SOAP note',
} as const;

export const PROVIDER_MATCHING = {
  imageAlt: 'A hand holding a phone that shows an app matching a patient with a specialist doctor',
  imageSrc: '/images/ai/opps-provider-phone.webp',
} as const;

export type MedicationStatus = 'low' | 'ok' | 'reordered';

export interface Medication {
  dose: string;
  image: string;
  name: string;
  status: MedicationStatus;
  statusLabel: string;
}

export const MEDICATION_REORDER = {
  dateLabel: 'Today, 11 Dec',
  days: [
    { date: 6, weekday: 'S' },
    { date: 7, weekday: 'M' },
    { date: 8, weekday: 'T' },
    { date: 9, weekday: 'W' },
    { date: 10, weekday: 'T' },
    { date: 11, weekday: 'F' },
    { date: 12, weekday: 'S' },
  ],
  medications: [
    {
      dose: '1 tablet · 125 mcg',
      image: '/images/ai/opps-med-vitamin-d3.webp',
      name: 'Vitamin D3',
      status: 'ok',
      statusLabel: '24 days left',
    },
    {
      dose: '1 capsule · 400 mg',
      image: '/images/ai/opps-med-magnesium.webp',
      name: 'Magnesium',
      status: 'low',
      statusLabel: '3 days left',
    },
    {
      dose: '1 capsule · 250 mg',
      image: '/images/ai/opps-med-omega-3.webp',
      name: 'Omega 3',
      status: 'reordered',
      statusLabel: 'Reordered',
    },
  ] satisfies readonly Medication[],
  reorder: { cta: 'Reorder', eyebrow: 'Running low', question: 'Reorder Magnesium?' },
  selectedDate: 11,
} as const;

export type BuyBoxIcon =
  'eligibility' | 'fulfilment' | 'landed' | 'return' | 'seller' | 'shipping' | 'stock';

/** Listed top to bottom in the order the pills first appear. */
export const BUY_BOX_CHECKS: readonly { icon: BuyBoxIcon; label: string }[] = [
  { icon: 'return', label: 'Return rate' },
  { icon: 'shipping', label: 'Shipping speed' },
  { icon: 'eligibility', label: 'Buy Box eligibility' },
  { icon: 'landed', label: 'Landed price check' },
  { icon: 'stock', label: 'Stock availability' },
  { icon: 'fulfilment', label: 'Fulfilment method' },
  { icon: 'seller', label: 'Seller rating check' },
];

export interface RepairItem {
  amount: number;
  label: string;
}

export const REPAIR_ESTIMATE = {
  columns: { cost: 'Est. cost', items: 'Itemized repairs' },
  items: [
    { amount: 2400, label: 'Roof flashing repair' },
    { amount: 950, label: 'Water heater replacement' },
    { amount: 500, label: 'Electrical outlet repairs' },
  ] satisfies readonly RepairItem[],
  note: 'Sample estimate · Use costs to negotiate repairs.',
  progress: { percent: 100, title: 'Estimate progress', turnaround: 'Within 24 hours' },
  report: { label: 'Home inspection report', status: 'Ready', title: 'Repair cost estimate' },
  total: 3850,
} as const;

export const SUPPLY_CHAIN = {
  barCount: 80,
  claims: { delta: '+3.2%', value: '45 claims' },
  details: 'Details',
  filledBars: 46,
  label: 'Exception recovery',
  stat: { delta: '+2.1%', note: 'vs last week', value: '58%' },
  stepper: 'Short-ships',
} as const;
