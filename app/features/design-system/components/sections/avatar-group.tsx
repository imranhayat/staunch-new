import type { ReactNode } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Avatar, type AvatarShape, type AvatarSize, type AvatarTone } from '@/shared/ui/avatar';
import { AvatarGroup } from '@/shared/ui/avatar-group';

const SIZES: Array<{ size: AvatarSize }> = [
  { size: '16' },
  { size: '24' },
  { size: '32' },
  { size: '40' },
  { size: '48' },
  { size: '56' },
  { size: '80' },
];

const TONES: AvatarTone[] = [
  'neutral',
  'brand',
  'purple',
  'blue',
  'green',
  'red',
  'amber',
  'cyan',
  'pink',
  'indigo',
];

function Labelled({ children, id, label }: { children: ReactNode; id: string; label: string }) {
  return (
    <DsCase id={id}>
      <div className="flex flex-col items-start gap-2">
        <span className="text-body-sm text-fg-secondary">{label}</span>
        {children}
      </div>
    </DsCase>
  );
}

function Stack({ shape = 'circular', size }: { shape?: AvatarShape; size: AvatarSize }) {
  return (
    <AvatarGroup>
      <Avatar shape={shape} size={size} tone="brand">
        AM
      </Avatar>
      <Avatar alt="" shape={shape} size={size} src="/images/avatar/female.png" />
      <Avatar shape={shape} size={size} tone="neutral">
        JK
      </Avatar>
      <Avatar shape={shape} size={size} tone="neutral">
        +3
      </Avatar>
    </AvatarGroup>
  );
}

export function AvatarGroupSection() {
  return (
    <ComponentSection
      description="Overlapping avatars. Each avatar overlaps its neighbour by a fifth of its size and gets a 2px ring in the surface colour. Give every avatar in the stack the same size."
      id="avatar-group"
      title="Avatar Group"
    >
      <Example title="Sizes" description="Every avatar size from 16 to 80.">
        {SIZES.map(({ size }) => (
          <Labelled id={`AvatarGroup-size-${size}`} key={size} label={size}>
            <Stack size={size} />
          </Labelled>
        ))}
      </Example>

      <Example
        title="Rectangular"
        description="The group works with the rounded-square avatar; the ring follows the avatar shape."
      >
        {(['32', '40', '56'] as const).map((size) => (
          <Labelled id={`AvatarGroup-rectangular-${size}`} key={size} label={size}>
            <Stack shape="rectangular" size={size} />
          </Labelled>
        ))}
      </Example>

      <Example title="Content" description="Initials, image, icon fallback and a count mix freely.">
        <Labelled id="AvatarGroup-image" label="Images">
          <AvatarGroup>
            <Avatar alt="" size="40" src="/images/avatar/female.png" />
            <Avatar alt="" size="40" src="/images/avatar/male.png" />
            <Avatar alt="" size="40" src="/images/avatar/female.png" />
          </AvatarGroup>
        </Labelled>
        <Labelled id="AvatarGroup-fallback" label="Icon fallback">
          <AvatarGroup>
            <Avatar size="40" />
            <Avatar size="40" />
            <Avatar size="40" />
          </AvatarGroup>
        </Labelled>
        <Labelled id="AvatarGroup-single" label="Single avatar">
          <AvatarGroup>
            <Avatar size="40" tone="brand">
              AM
            </Avatar>
          </AvatarGroup>
        </Labelled>
      </Example>

      <Example
        title="Tones"
        description="Neutral and brand are the DS tones; the eight colours are the design file's optional palette."
      >
        <Labelled id="AvatarGroup-tones" label="All tones">
          <AvatarGroup>
            {TONES.map((tone) => (
              <Avatar key={tone} size="32" tone={tone}>
                {tone.slice(0, 2).toUpperCase()}
              </Avatar>
            ))}
          </AvatarGroup>
        </Labelled>
      </Example>
    </ComponentSection>
  );
}
