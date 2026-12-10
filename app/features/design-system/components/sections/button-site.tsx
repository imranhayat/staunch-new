import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button, type ButtonSiteVariant } from '@/shared/ui/button';

const SITE_VARIANTS: { label: string; surface: string; variant: ButtonSiteVariant }[] = [
  { label: 'Site primary', surface: 'bg-site-bg-dark', variant: 'site-primary' },
  { label: 'Site glass', surface: 'bg-site-bg-dark', variant: 'site-glass' },
  { label: 'Site white', surface: 'bg-site-brand', variant: 'site-white' },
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
      description="Marketing-site buttons: DM Mono uppercase label, 8px corners, 40px (md) or 52px (lg). Scoped by data-site=staunch. Hover and pressed overlays and the white variant's states are inferred from the design tokens, not drawn."
    >
      <div data-site="staunch">
        {SITE_VARIANTS.map(({ label, surface, variant }) => (
          <Example key={variant} title={label}>
            <div className={`flex w-full flex-col gap-6 rounded-lg p-6 ${surface}`}>
              {SITE_SIZES.map((size) => (
                <div className="flex flex-wrap items-end gap-x-6 gap-y-4" key={size}>
                  {STATES.map((state) => (
                    <div className="flex flex-col items-start gap-2" key={state.label}>
                      <span className="text-body-sm text-fg-inverse">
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
