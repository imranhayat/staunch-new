import { ComponentSection, Example } from '@/features/design-system/components/Showcase';

import { ColorSwatch } from './ColorSwatch';
import { paletteFamilies, paletteTintGroups, SEMANTIC_GROUPS } from './constants';

const GRID = 'grid w-full grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8';

export function ColorsSection() {
  const families = paletteFamilies();
  const tintGroups = paletteTintGroups();

  return (
    <ComponentSection
      id="colors"
      title="Colors"
      description="Every colour in the app lives in palette.css as a named token. Semantic tokens (text-fg-default, bg-bg-surface, border-subtle) point at the palette and switch with the theme."
    >
      {families.map((family) => (
        <Example
          key={family.id}
          title={family.title}
          description={family.description}
          contentClassName={GRID}
        >
          {family.colors.map((color) => (
            <ColorSwatch key={color.name} compact {...color} />
          ))}
        </Example>
      ))}

      {tintGroups.map((group) => (
        <Example
          key={`${group.id}-tints`}
          title={`${group.title}: opacity tints`}
          description="-aNN is the colour at NN% opacity, stored as 8-digit hex (#RRGGBBAA). Shown over white and black."
          contentClassName={GRID}
        >
          {group.colors.map((color) => (
            <ColorSwatch key={color.name} compact tint {...color} />
          ))}
        </Example>
      ))}

      {SEMANTIC_GROUPS.map((group) => (
        <Example
          key={group.title}
          title={group.title}
          description={group.description}
          contentClassName="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {group.swatches.map((swatch) => (
            <ColorSwatch key={swatch.token} {...swatch} />
          ))}
        </Example>
      ))}
    </ComponentSection>
  );
}
