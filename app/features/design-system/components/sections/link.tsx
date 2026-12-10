import { DsCase } from '@/features/design-system/components/DsCase';
import { Example } from '@/features/design-system/components/Showcase';
import { Link } from '@/shared/ui/link';

const STATES = [
  { label: 'Rest' },
  { force: 'hover', label: 'Hover' },
  { force: 'active', label: 'Pressed' },
  { force: 'focus', label: 'Focus' },
  { label: 'Visited', visited: true },
  { disabled: true, label: 'Disabled' },
] as const;

export function LinkExamples() {
  return (
    <>
      <Example
        title="Link states"
        description="Static rest, hover, pressed, focus, visited and disabled, forced with data-force (the properties :hover, :active and :focus-visible set). The DS draws no separate visited colour, so visited matches rest."
      >
        {STATES.map((state) => (
          <DsCase id={`Link-state-${state.label.toLowerCase()}`} key={state.label}>
            <div className="flex flex-col items-start gap-2">
              <span className="text-body-sm text-fg-secondary">{state.label}</span>
              <Link
                data-force={'force' in state ? state.force : undefined}
                disabled={'disabled' in state}
                href={'visited' in state ? '#visited' : '#state'}
              >
                Read the docs
              </Link>
            </div>
          </DsCase>
        ))}
        <DsCase id="Link-state-inherit">
          <div className="flex flex-col items-start gap-2">
            <span className="text-body-sm text-fg-secondary">Inherit colour</span>
            <span className="text-fg-secondary">
              Need help?{' '}
              <Link href="#state" tone="inherit">
                Contact support
              </Link>
            </span>
          </div>
        </DsCase>
      </Example>

      <Example
        title="Link"
        description="Inline link in running text: fg-primary, underlined. Hover and pressed go to fg-default. inherit takes the surrounding colour; disabled is aria-disabled."
        contentClassName="flex-col items-start"
      >
        <DsCase id="Link-default">
          <p className="m-0">
            By continuing you agree to the <Link href="#terms">Terms of service</Link>.
          </p>
        </DsCase>
        <DsCase id="Link-inherit">
          <p className="m-0 text-fg-secondary">
            Need help?{' '}
            <Link href="#support" tone="inherit">
              Contact support
            </Link>{' '}
            any time.
          </p>
        </DsCase>
        <DsCase id="Link-disabled">
          <p className="m-0">
            By continuing you agree to the{' '}
            <Link disabled href="#terms">
              Terms of service
            </Link>
            .
          </p>
        </DsCase>
      </Example>
    </>
  );
}
