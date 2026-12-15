import { ComponentSection, Example } from '@/features/design-system/components/Showcase';

import { gradientTokens, shadowTokens } from './parse';
import { TOKEN_GRID, TokenCard } from './TokenCard';

function shadowStyle(name: string) {
  if (name.startsWith('--text-shadow-')) return { textShadow: `var(${name})` };
  if (name.startsWith('--inset-shadow-')) return { boxShadow: `var(${name})` };
  return { boxShadow: `var(${name})` };
}

export function ShadowSection() {
  return (
    <ComponentSection
      id="shadows"
      title="Shadows"
      description="Elevation, rings and glows. Names describe the shape, not a page: ring, soft, lift, float, halo, card, glow, glass."
    >
      <Example title="Scale" contentClassName={TOKEN_GRID}>
        {shadowTokens().map((token) => {
          const isText = token.name.startsWith('--text-shadow-');
          return (
            <TokenCard key={token.name} label={token.name.replace(/^--/, '')} meta={token.value}>
              <div className="grid h-20 w-full place-items-center rounded-md bg-bg-canvas p-3">
                <div
                  className="grid h-full w-full place-items-center rounded-sm bg-bg-surface text-body-sm text-fg-default"
                  style={shadowStyle(token.name)}
                >
                  {isText ? <span style={shadowStyle(token.name)}>Aa</span> : null}
                </div>
              </div>
            </TokenCard>
          );
        })}
      </Example>
    </ComponentSection>
  );
}

export function GradientSection() {
  return (
    <ComponentSection
      id="gradients"
      title="Gradients"
      description="Gradient fills. Use bg-fade-up, or bg-(image:--gradient-name) for the others."
    >
      <Example title="Scale" contentClassName={TOKEN_GRID}>
        {gradientTokens().map((token) => (
          <TokenCard key={token.name} label={token.name.replace(/^--/, '')} meta="gradient">
            <div
              className="h-24 w-full rounded-md border border-subtle bg-neutral-2200"
              style={{ backgroundImage: `var(${token.name})` }}
            />
          </TokenCard>
        ))}
      </Example>
    </ComponentSection>
  );
}
