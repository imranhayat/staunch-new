import { Link } from 'react-router';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button, type ButtonDsVariant } from '@/shared/ui/button';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  DownloadIcon,
  FilterIcon,
  LoaderIcon,
  PlusIcon,
  UploadIcon,
  UsersIcon,
} from '@/shared/ui/icons';

const VARIANTS: ButtonDsVariant[] = [
  'primary',
  'secondary',
  'tonal',
  'ghost',
  'danger',
  'tertiary',
];
const SIZES = ['sm', 'md', 'lg'] as const;
const LABEL = 'Save changes';
const STATES = [
  { force: undefined, label: 'Default' },
  { force: 'hover', label: 'Hover' },
  { force: 'active', label: 'Pressed' },
  { force: 'focus', label: 'Focus' },
  { disabled: true, label: 'Disabled' },
  { label: 'Loading', loading: true },
] as const;
const MATRIX_VARIANTS: { label: string; variant: ButtonDsVariant }[] = [
  { label: 'Primary', variant: 'primary' },
  { label: 'Secondary', variant: 'secondary' },
  { label: 'Ghost', variant: 'ghost' },
  { label: 'Tonal', variant: 'tonal' },
  { label: 'Destructive', variant: 'danger' },
];

export function ButtonSection() {
  return (
    <ComponentSection
      id="button"
      title="Button"
      description="Action with 12px corners (8px at sm). Variants primary, secondary, tonal, ghost, danger and tertiary; sizes sm 32, md 40, lg 48. Without a size prop a button is the legacy xl (56px) and without a variant it is the default (primary look), as before. The DS shows a primary's icon only in a page header; here the icon always renders, so the specimens leave it out."
    >
      {SIZES.map((size) => (
        <Example key={size} title={`Variants, ${size}`}>
          {VARIANTS.map((variant) => (
            <DsCase id={`Button-${variant}-${size}`} key={variant}>
              <Button size={size} variant={variant}>
                {LABEL}
              </Button>
            </DsCase>
          ))}
        </Example>
      ))}

      <Example
        title="Legacy size"
        description="No size prop: xl, 56px, 32px side padding. icon-xl is the 56px square."
      >
        <Button>{LABEL}</Button>
        <Button leftIcon={<PlusIcon />} variant="outline">
          New project
        </Button>
        <Button aria-label="Add" size="icon-xl" variant="ghost">
          <PlusIcon />
        </Button>
      </Example>

      <Example
        title="With icon"
        description="The primary specimen has no icon (the DS hides it outside a page header); the other variants show it."
      >
        {VARIANTS.map((variant) => (
          <DsCase id={`Button-${variant}-icon`} key={variant}>
            <Button
              leftIcon={variant === 'primary' ? undefined : <PlusIcon />}
              size="md"
              variant={variant}
            >
              New project
            </Button>
          </DsCase>
        ))}
      </Example>

      <Example
        title="State matrix"
        description="Static default, hover, pressed, focus, disabled and loading for every variant, forced with data-force (the same overlay and focus properties :hover, :active and :focus-visible set)."
      >
        <div className="flex w-full flex-col gap-6">
          {MATRIX_VARIANTS.map(({ label, variant }) => (
            <div className="flex flex-col gap-2" key={variant}>
              <span className="text-label-sm text-fg-secondary">{label}</span>
              <div className="flex flex-wrap items-start gap-x-6 gap-y-4">
                {STATES.map((state) => (
                  <DsCase
                    id={`Button-${variant}-state-${state.label.toLowerCase()}`}
                    key={state.label}
                  >
                    <div className="flex flex-col items-start gap-2">
                      <span className="text-body-sm text-fg-secondary">{state.label}</span>
                      <Button
                        aria-busy={'loading' in state ? true : undefined}
                        data-force={'force' in state ? state.force : undefined}
                        disabled={'disabled' in state}
                        leftIcon={
                          'loading' in state ? <LoaderIcon className="animate-spin" /> : undefined
                        }
                        size="md"
                        variant={variant}
                      >
                        {'loading' in state ? 'Saving' : LABEL}
                      </Button>
                    </div>
                  </DsCase>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Example>

      <Example
        title="Icon button states"
        description="Ghost and tertiary rest with no container fill; hover and pressed draw only the overlay."
      >
        {(['primary', 'secondary', 'ghost', 'tertiary', 'tonal'] as const).map((variant) => (
          <div className="flex flex-col items-start gap-2" key={variant}>
            <span className="text-body-sm text-fg-secondary">{variant}</span>
            <div className="flex gap-3">
              {(['hover', 'active', 'focus', undefined] as const).map((force) => (
                <DsCase id={`IconButton-${variant}-state-${force ?? 'default'}`} key={force ?? 'd'}>
                  <Button aria-label="Add" data-force={force} size="icon-md" variant={variant}>
                    <PlusIcon />
                  </Button>
                </DsCase>
              ))}
            </div>
          </div>
        ))}
      </Example>

      <Example title="Disabled">
        {VARIANTS.map((variant) => (
          <DsCase id={`Button-${variant}-disabled`} key={variant}>
            <Button disabled size="md" variant={variant}>
              {LABEL}
            </Button>
          </DsCase>
        ))}
      </Example>

      <Example title="Busy" description="Three dots, pointer events off, width of the dots only.">
        {VARIANTS.map((variant) => (
          <DsCase id={`Button-${variant}-busy`} key={variant}>
            <Button busy size="md" variant={variant}>
              {LABEL}
            </Button>
          </DsCase>
        ))}
        <DsCase id="Button-secondary-aria-busy">
          <Button
            aria-busy
            leftIcon={<LoaderIcon className="animate-spin" />}
            size="md"
            variant="secondary"
          >
            Saving
          </Button>
        </DsCase>
      </Example>

      <Example
        title="Done layer"
        description="Success layer slides up, then leaves through the top."
      >
        <DsCase id="Button-primary-done">
          <Button done="Patient added" size="md">
            Add patient
          </Button>
        </DsCase>
        <DsCase id="Button-secondary-done">
          <Button done="Patient added" size="md" variant="secondary">
            Add patient
          </Button>
        </DsCase>
        <DsCase id="Button-primary-done-out">
          <Button done="Patient added" doneOut size="md">
            Add patient
          </Button>
        </DsCase>
      </Example>

      <Example title="Icons, chip and block">
        <DsCase id="Button-primary-chip">
          <Button iconChip leftIcon={<PlusIcon />} size="md">
            Add client
          </Button>
        </DsCase>
        <DsCase id="Button-tonal-menu">
          <Button
            leftIcon={<UsersIcon />}
            rightIcon={<ChevronDownIcon />}
            size="sm"
            variant="tonal"
          >
            All providers
          </Button>
        </DsCase>
        <DsCase id="Button-ghost-icon-right">
          <Button rightIcon={<ArrowRightIcon />} size="md" variant="ghost">
            Next
          </Button>
        </DsCase>
        <DsCase id="Button-primary-block">
          <div className="w-80">
            <Button block size="md">
              Continue
            </Button>
          </div>
        </DsCase>
      </Example>

      <Example
        title="As link"
        description="asChild styles this app's anchor or router Link as a button."
      >
        <DsCase id="Button-secondary-anchor">
          <Button asChild size="md" variant="secondary">
            <Link to="/design-system">Open case</Link>
          </Button>
        </DsCase>
        <DsCase id="Button-primary-anchor">
          <Button asChild size="md">
            <Link to="/design-system">Open case</Link>
          </Button>
        </DsCase>
      </Example>

      <Example
        title="Contexts"
        description="Set by an ancestor's data-slot: page-actions lifts text buttons on hover, dialog-content grows sm to 40px."
      >
        <DsCase id="Button-page-header-primary">
          <div data-slot="page-header">
            <Button leftIcon={<PlusIcon />} size="md">
              New project
            </Button>
          </div>
        </DsCase>
        <DsCase id="Button-page-actions">
          <div className="flex flex-wrap items-center gap-2" data-slot="page-actions">
            <Button leftIcon={<DownloadIcon />} size="md" variant="secondary">
              Export
            </Button>
            <Button aria-label="Upload" size="icon-md" variant="ghost">
              <UploadIcon />
            </Button>
            <Button leftIcon={<FilterIcon />} size="md" variant="tonal">
              Filters
            </Button>
            <Button leftIcon={<PlusIcon />} size="md">
              New project
            </Button>
          </div>
        </DsCase>
        <DsCase id="Button-dialog-sm">
          <div className="block" data-slot="dialog-content">
            <Button size="sm" variant="secondary">
              Cancel
            </Button>{' '}
            <Button size="sm">Save changes</Button>
          </div>
        </DsCase>
      </Example>

      {SIZES.map((size) => (
        <Example key={size} title={`Icon buttons, ${size}`} description="Always needs aria-label.">
          {VARIANTS.map((variant) => (
            <DsCase id={`IconButton-${variant}-${size}`} key={variant}>
              <Button aria-label="Add" size={`icon-${size}`} variant={variant}>
                <PlusIcon />
              </Button>
            </DsCase>
          ))}
        </Example>
      ))}

      <Example title="Icon buttons, disabled">
        {VARIANTS.map((variant) => (
          <DsCase id={`IconButton-${variant}-disabled`} key={variant}>
            <Button aria-label="Add" disabled size="icon-md" variant={variant}>
              <PlusIcon />
            </Button>
          </DsCase>
        ))}
      </Example>
    </ComponentSection>
  );
}
