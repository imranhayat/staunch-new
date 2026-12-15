import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Typography } from '@/shared/ui/Typography';

import {
  containerTokens,
  durationTokens,
  easeTokens,
  layerTokens,
  sizeTokens,
  spaceTokens,
  type Token,
} from './parse';

function BarRows({ tokens, keyPrefix }: { tokens: Token[]; keyPrefix: string }) {
  return (
    <div className="w-full space-y-2">
      {tokens.map((token) => (
        <div key={token.name} className="grid items-center gap-3 sm:grid-cols-[--spacing(50)_1fr]">
          <div className="min-w-0">
            <Typography variant="caption" fontWeight="medium" className="truncate">
              {token.name.replace(keyPrefix, '')}
            </Typography>
            <Typography variant="footer" className="font-mono text-fg-secondary">
              {token.value}
            </Typography>
          </div>
          <div
            className="h-3 rounded-xs bg-primary"
            style={{ width: `min(var(${token.name}), 100%)` }}
          />
        </div>
      ))}
    </div>
  );
}

function ValueRows({ tokens }: { tokens: Token[] }) {
  return (
    <div className="w-full divide-y divide-subtle rounded-md border border-subtle">
      {tokens.map((token) => (
        <div key={token.name} className="flex items-center justify-between gap-4 px-4 py-2">
          <Typography variant="caption" fontWeight="medium">
            {token.name.replace(/^--/, '')}
          </Typography>
          <Typography variant="footer" className="font-mono text-fg-secondary">
            {token.value}
          </Typography>
        </div>
      ))}
    </div>
  );
}

export function SpacingSection() {
  return (
    <ComponentSection
      id="spacing"
      title="Spacing and sizes"
      description="The space scale, control and icon sizes, and page widths."
    >
      <Example title="Space scale" description="--space-N, as var(--space-8)">
        <BarRows tokens={spaceTokens()} keyPrefix="--" />
      </Example>
      <Example title="Sizes" description="Controls, icons, hit area, sidebar and search.">
        <BarRows tokens={sizeTokens()} keyPrefix="--size-" />
      </Example>
      <Example title="Containers" description="Page widths for max-w-*.">
        <BarRows tokens={containerTokens()} keyPrefix="--container-" />
      </Example>
    </ComponentSection>
  );
}

export function TimingSection() {
  return (
    <ComponentSection
      id="timing"
      title="Timing and layers"
      description="Motion durations and easings, and the stacking order."
    >
      <Example title="Durations">
        <ValueRows tokens={durationTokens()} />
      </Example>
      <Example title="Easings">
        <ValueRows tokens={easeTokens()} />
      </Example>
      <Example title="Layers" description="z-index values, low to high.">
        <ValueRows tokens={layerTokens()} />
      </Example>
    </ComponentSection>
  );
}
