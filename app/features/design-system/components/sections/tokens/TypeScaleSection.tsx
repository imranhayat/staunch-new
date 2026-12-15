import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Typography } from '@/shared/ui/Typography';

import { textTokens } from './parse';

const SAMPLE = 'The quick brown fox';

export function TypeScaleSection() {
  const tokens = textTokens();
  return (
    <ComponentSection
      id="text-scale"
      title="Text scale"
      description="Every text size is one token: text-body-sm, text-heading-lg, text-display. Size, line height and tracking come together. Responsive steps shrink on phones."
    >
      <Example title="Sizes" description="Size / line height, tracking, and the phone steps.">
        <div className="w-full divide-y divide-subtle rounded-md border border-subtle">
          {tokens.map((token) => (
            <div
              key={token.name}
              className="grid items-center gap-x-6 gap-y-1 px-4 py-3 md:grid-cols-[--spacing(55)_1fr]"
            >
              <div className="min-w-0">
                <Typography variant="caption" fontWeight="medium" className="truncate">
                  text-{token.name}
                </Typography>
                <Typography variant="footer" className="font-mono text-fg-secondary">
                  {token.size} / {token.line}
                  {token.tracking ? ` / ${token.tracking}` : ''}
                </Typography>
                {token.phone ? (
                  <Typography variant="footer" className="font-mono text-fg-secondary">
                    phone {token.phone}
                    {token.small ? `, small ${token.small}` : ''}
                  </Typography>
                ) : null}
              </div>
              <p
                className="min-w-0 truncate text-fg-default"
                style={{
                  fontSize: `var(--text-${token.name})`,
                  lineHeight: `var(--text-${token.name}--line-height)`,
                  letterSpacing: token.tracking
                    ? `var(--text-${token.name}--letter-spacing)`
                    : undefined,
                }}
              >
                {SAMPLE}
              </p>
            </div>
          ))}
        </div>
      </Example>
    </ComponentSection>
  );
}
