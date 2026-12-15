import { useEffect, useRef, useState } from 'react';

import { Typography } from '@/shared/ui/Typography';

type ColorSwatchProps = {
  name: string;
  token: string;
  utility: string;
  compact?: boolean;
  tint?: boolean;
};

function toHex(computed: string): string {
  const match = computed.match(/rgba?\(([^)]+)\)/);
  if (!match) return computed;
  const [r, g, b, a] = match[1]
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(Number);
  const channel = (value: number) => Math.round(value).toString(16).padStart(2, '0');
  const alpha = a !== undefined && a < 1 ? channel(a * 255) : '';
  return `#${channel(r)}${channel(g)}${channel(b)}${alpha}`;
}

export function ColorSwatch({
  name,
  token,
  utility,
  compact = false,
  tint = false,
}: ColorSwatchProps) {
  const chip = useRef<HTMLDivElement>(null);
  const [hex, setHex] = useState('');

  useEffect(() => {
    if (chip.current) setHex(toHex(getComputedStyle(chip.current).backgroundColor));
  }, [token]);

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div
        className={`${compact ? 'h-hit-min' : 'h-16'} relative w-full overflow-hidden rounded-sm border border-subtle`}
      >
        {tint ? (
          <div className="absolute inset-0 flex" aria-hidden>
            <div className="flex-1 bg-white" />
            <div className="flex-1 bg-black" />
          </div>
        ) : null}
        <div ref={chip} className="absolute inset-0" style={{ backgroundColor: `var(${token})` }} />
      </div>
      <div className="flex min-w-0 flex-col gap-0.5">
        <Typography variant="caption" fontWeight="medium" className="truncate">
          {name}
        </Typography>
        <Typography variant="footer" className="truncate text-fg-secondary">
          {utility}
        </Typography>
        <Typography variant="footer" className="truncate font-mono text-fg-secondary">
          {hex || ' '}
        </Typography>
      </div>
    </div>
  );
}
