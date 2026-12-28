import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button, type ButtonSiteVariant } from '@/shared/ui/button';

const SITE_VARIANTS: {
  label: string;
  labelClass?: string;
  surface: string;
  variant: ButtonSiteVariant;
}[] = [
  { label: 'Site primary', surface: 'bg-black', variant: 'site-primary' },
  { label: 'Site glass', surface: 'bg-black', variant: 'site-glass' },
  { label: 'Site white', surface: 'bg-primary', variant: 'site-white' },
  { label: 'Site outline (Light)', surface: 'bg-neutral-950', variant: 'site-outline' },
  {
    label: 'Site soft (On light)',
    labelClass: 'text-fg-secondary',
    surface: 'bg-primary-soft',
    variant: 'site-soft',
  },
];
const SITE_SIZES = ['sm', 'md', 'lg'] as const;
const LABEL = 'Book a call';
const STATES = [
  { force: undefined, label: 'Default' },
  { force: 'hover', label: 'Hover' },
  { force: 'active', label: 'Pressed' },
  { force: 'focus', label: 'Focus' },
  { disabled: true, label: 'Disabled' },
] as const;

export function ButtonSiteSection() {
  return (
    <ComponentSection
      id="button-site"
      title="Button, site variants"
      description="Marketing-site buttons: uppercase Inter Tight label with DM Mono digits, 8px corners, 40px (md) or 52px (lg). Scoped by data-site=staunch. Primary, glass (Dark), outline (Light) and soft (On light) follow the drawn default, hover and focus; focus is a solid dark fill with a white label and no stroke (primary goes deeper violet). Pressed, disabled and the white variant's states are derived from the design tokens."
    >
      <div data-site="staunch">
        {SITE_VARIANTS.map(({ label, labelClass = 'text-fg-inverse', surface, variant }) => (
          <Example key={variant} title={label}>
            <div className={`flex w-full flex-col gap-6 rounded-lg p-6 ${surface}`}>
              {SITE_SIZES.map((size) => (
                <div className="flex flex-wrap items-end gap-x-6 gap-y-4" key={size}>
                  {STATES.map((state) => (
                    <div className="flex flex-col items-start gap-2" key={state.label}>
                      <span className={`text-body-sm ${labelClass}`}>
                        {state.label}, {size}
                      </span>
                      <Button
                        data-force={'force' in state ? state.force : undefined}
                        disabled={'disabled' in state}
                        size={size}
                        variant={variant}
                      >
                        {LABEL}
                      </Button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Example>
        ))}
      </div>
    </ComponentSection>
  );
}
