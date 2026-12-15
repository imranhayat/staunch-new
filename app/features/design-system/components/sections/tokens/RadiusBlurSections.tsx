import { ComponentSection, Example } from '@/features/design-system/components/Showcase';

import { blurTokens, radiusTokens } from './parse';
import { TOKEN_GRID, TokenCard } from './TokenCard';

const BLUR_BACKDROP =
  'relative h-16 overflow-hidden rounded-md bg-linear-to-r from-primary to-primary-light';

export function RadiusSection() {
  return (
    <ComponentSection
      id="radius"
      title="Radius"
      description="Corner steps used by rounded-*. Values within about 3px share one step."
    >
      <Example title="Scale" contentClassName={TOKEN_GRID}>
        {radiusTokens().map((token) => {
          const key = token.name.replace('--radius-', '');
          return (
            <TokenCard key={token.name} label={`rounded-${key}`} meta={token.value}>
              <div
                className="h-16 w-full border border-primary bg-primary-soft"
                style={{ borderRadius: `var(${token.name})` }}
              />
            </TokenCard>
          );
        })}
      </Example>
    </ComponentSection>
  );
}

export function BlurSection() {
  return (
    <ComponentSection
      id="blur"
      title="Blur"
      description="Blur steps for blur-* and backdrop-blur-*. The sample blurs the gradient behind a glass panel."
    >
      <Example title="Scale" contentClassName={TOKEN_GRID}>
        {blurTokens().map((token) => {
          const key = token.name.replace('--blur-', '');
          return (
            <TokenCard key={token.name} label={`backdrop-blur-${key}`} meta={token.value}>
              <div className={BLUR_BACKDROP}>
                <div
                  className="absolute inset-3 rounded-sm border border-white-a20 bg-white-a25"
                  style={{ backdropFilter: `blur(var(${token.name}))` }}
                />
              </div>
            </TokenCard>
          );
        })}
      </Example>
    </ComponentSection>
  );
}
