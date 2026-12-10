import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { APP_NAME } from '@/shared/ui/brand-logo';
import { Typography, type TypographyStyle } from '@/shared/ui/Typography';

import { LinkExamples } from './link';

const STYLES: TypographyStyle[] = [
  'display',
  'heading-lg',
  'heading-md',
  'heading-sm',
  'body-lg',
  'body-base',
  'body-sm',
  'label-lg',
  'label-base',
  'label-sm',
  'label-13',
  'body-13',
  'badge',
  'overline',
  'code',
];
const HEADING_VARIANTS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;
const HEADING_SIZES = {
  h1: { base: '3xl', md: '5xl', lg: '6xl' },
  h2: { base: '2xl', md: '4xl', lg: '5xl' },
  h3: { base: '2xl', md: '3xl', lg: '4xl' },
  h4: { base: 'xl', md: '2xl', lg: '3xl' },
  h5: { base: 'lg', md: 'xl', lg: '2xl' },
  h6: { base: 'base', md: 'lg', lg: 'xl' },
} as const;
const BODY_VARIANTS = ['body1', 'body2', 'body3'] as const;
const WEIGHTS = ['regular', 'medium', 'semibold', 'bold'] as const;
const TEXT_COLORS = ['text-fg-default', 'text-fg-secondary', 'text-fg-primary'] as const;

export function TypographySection() {
  return (
    <ComponentSection
      id="typography"
      title="Typography"
      description="SaaS Temp type styles. Pick one per job and never override size or weight. Display is 32/40 and shrinks to 28/36 under 640px."
    >
      <Example
        title="Type styles"
        description="variant display, heading-lg/md/sm, body-lg/base/sm, label-lg/base/sm, overline, code. Design-file extras: label-13 (13/16, medium), body-13 (13/19, regular), badge (11/16, medium). Weights: display bold, headings semibold, body regular, labels medium, overline semibold."
        contentClassName="flex-col items-start"
      >
        {STYLES.map((style) => (
          <DsCase id={`TypeStyles-${style}`} key={style}>
            <Typography as="p" className="m-0" variant={style}>
              Patients waiting for review
            </Typography>
          </DsCase>
        ))}
        <DsCase id="TypeStyles-heading-element">
          <Typography className="m-0" variant="heading-lg">
            Team
          </Typography>
        </DsCase>
      </Example>

      <LinkExamples />

      <Example
        title="Legacy headings"
        description="variant h1–h6 with size breakpoints. base is mobile, md tablet, lg desktop. Kept for existing callers."
      >
        <div className="w-full space-y-4">
          {HEADING_VARIANTS.map((variant) => (
            <Typography key={variant} variant={variant} size={HEADING_SIZES[variant]}>
              {`Heading ${variant.slice(1)}`}
            </Typography>
          ))}
        </div>
      </Example>

      <Example
        title="Legacy body"
        description="variant body1, body2, body3. Default weight is regular."
      >
        <div className="w-full space-y-3">
          {BODY_VARIANTS.map((variant) => (
            <Typography key={variant} variant={variant}>
              {variant} — {APP_NAME} helps teams get work done.
            </Typography>
          ))}
        </div>
      </Example>

      <Example title="Legacy caption and footer" description="variant caption, footer">
        <div className="w-full space-y-3">
          <Typography variant="caption" as="p" className="text-fg-secondary">
            Caption text for supporting details.
          </Typography>
          <Typography variant="footer" className="text-fg-secondary">
            Footer text for legal or meta copy.
          </Typography>
        </div>
      </Example>

      <Example title="Legacy weights" description="regular, medium, semibold, bold">
        <div className="w-full space-y-3">
          {WEIGHTS.map((fontWeight) => (
            <Typography key={fontWeight} variant="body1" fontWeight={fontWeight}>
              {fontWeight}
            </Typography>
          ))}
        </div>
      </Example>

      <Example title="Color" description="Semantic text tokens via className">
        <div className="w-full space-y-3">
          {TEXT_COLORS.map((className) => (
            <Typography key={className} variant="body2" className={className}>
              {className}
            </Typography>
          ))}
        </div>
      </Example>
    </ComponentSection>
  );
}
