import type { ReactNode } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Avatar, type AvatarDsSize, AvatarGroup, type AvatarTone } from '@/shared/ui/avatar';

const PHOTO_SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23b6a3f5'/%3E%3Ccircle cx='32' cy='26' r='12' fill='%23fff'/%3E%3Cpath d='M12 64a20 16 0 0 1 40 0z' fill='%23fff'/%3E%3C/svg%3E";
const SIZELESS_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Crect width='10' height='10' fill='%23059669'/%3E%3C/svg%3E";

const COLOUR_TONES: AvatarTone[] = [
  'purple',
  'blue',
  'green',
  'red',
  'amber',
  'cyan',
  'pink',
  'indigo',
];

const SIZES = [
  { id: 'xs', label: 'XS 24', letters: 'A', size: 'xs' },
  { id: 'sm', label: 'SM 32', letters: 'AM', size: 'sm' },
  { id: 'md', label: 'MD 40', letters: 'AM', size: 'md' },
  { id: 'lg', label: 'LG 56', letters: 'AM', size: 'lg' },
] as const;

const ROWS: Array<{
  description?: string;
  id: string;
  render: (size: AvatarDsSize, letters: string) => ReactNode;
  title: string;
}> = [
  {
    id: 'initials',
    render: (size, letters) => (
      <Avatar size={size} tone="neutral">
        {letters}
      </Avatar>
    ),
    title: 'Initials (one letter at XS)',
  },
  {
    id: 'initials-brand',
    render: (size, letters) => (
      <Avatar size={size} tone="brand">
        {letters}
      </Avatar>
    ),
    title: 'Initials, brand',
  },
  {
    id: 'image',
    render: (size) => <Avatar alt="Aarav Mehta" size={size} src={PHOTO_SRC} />,
    title: 'Image',
  },
  {
    description: 'No initials and no image: the outline user glyph at half the avatar size.',
    id: 'icon',
    render: (size) => <Avatar size={size} />,
    title: 'Icon fallback',
  },
];

export function AvatarSection() {
  return (
    <ComponentSection
      description="Initials, image or icon fallback. Neutral by default (bg-avatar with fg-avatar initials, weight 600); eight optional colour tones. Sizes xs 24 (one letter), sm 32, md 40, lg 56."
      id="avatar"
      title="Avatar"
    >
      {ROWS.map((row) => (
        <Example description={row.description} key={row.id} title={row.title}>
          {SIZES.map(({ id, label, letters, size }) => (
            <DsCase id={`Avatar-${row.id}-${id}`} key={id}>
              <div className="flex flex-col items-start gap-2">
                <span className="text-body-sm text-fg-secondary">{label}</span>
                <span className="flex h-14 items-center">{row.render(size, letters)}</span>
              </div>
            </DsCase>
          ))}
        </Example>
      ))}

      <Example
        title="Stacked"
        description="Overlaps by a fifth of the size and gets a surface-coloured ring."
      >
        {(['sm', 'md'] as const).map((size) => (
          <DsCase id={`Avatar-group-${size}`} key={size}>
            <div className="flex flex-col items-start gap-2">
              <span className="text-body-sm text-fg-secondary">{size.toUpperCase()}</span>
              <AvatarGroup>
                <Avatar size={size} tone="brand">
                  AM
                </Avatar>
                <Avatar alt="" size={size} src={PHOTO_SRC} />
                <Avatar size={size} tone="neutral">
                  JK
                </Avatar>
                <Avatar size={size} tone="neutral">
                  +3
                </Avatar>
              </AvatarGroup>
            </div>
          </DsCase>
        ))}
      </Example>

      <Example
        title="Rectangular"
        description="shape rectangular: 10px radius (rounded-row) from 24 to 56, initials weight 600. The design file draws table and list avatars this way."
      >
        {SIZES.map(({ id, label, letters, size }) => (
          <DsCase id={`Avatar-rectangular-${id}`} key={id}>
            <div className="flex flex-col items-start gap-2">
              <span className="text-body-sm text-fg-secondary">{label}</span>
              <Avatar shape="rectangular" size={size} tone="neutral">
                {letters}
              </Avatar>
            </div>
          </DsCase>
        ))}
      </Example>

      <Example
        title="Colour tones"
        description="Optional tone values from the design file's eight-colour palette (bg-avatar-* with fg-avatar-*). Nothing picks one automatically; the caller chooses."
      >
        {COLOUR_TONES.map((tone) => (
          <DsCase id={`Avatar-tone-${tone}`} key={tone}>
            <div className="flex flex-col items-start gap-2">
              <span className="text-body-sm text-fg-secondary">{tone}</span>
              <Avatar shape="rectangular" size="sm" tone={tone}>
                AM
              </Avatar>
            </div>
          </DsCase>
        ))}
      </Example>

      <Example
        title="Behaviour"
        description="Broken image sources the initials or icon fallback; an SVG without intrinsic size still shows; long initials truncate. Rectangular is the photo-upload square."
      >
        <Avatar alt="Broken" src="/images/avatar/missing.png">
          JD
        </Avatar>
        <Avatar alt="Broken" shape="rectangular" src="/images/avatar/missing.png" />
        <span data-testid="avatar-svg">
          <Avatar alt="Vector" src={SIZELESS_SVG} />
        </span>
        <span data-testid="avatar-long">
          <Avatar size="xs">VeryLongInitials</Avatar>
        </span>
        <span data-testid="avatar-long-40">
          <Avatar>AlexanderTheGreat</Avatar>
        </span>
        <Avatar shape="rectangular" size="lg">
          AM
        </Avatar>
      </Example>
    </ComponentSection>
  );
}
