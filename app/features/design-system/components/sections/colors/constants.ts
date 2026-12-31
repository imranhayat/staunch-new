import paletteCss from '@/shared/styles/tokens/palette.css?raw';

export type PaletteColor = {
  name: string;
  token: string;
  utility: string;
};

export type PaletteFamily = {
  id: string;
  title: string;
  description: string;
  colors: PaletteColor[];
};

export type SemanticSwatch = {
  name: string;
  token: string;
  utility: string;
};

export type SemanticGroup = {
  title: string;
  description: string;
  swatches: SemanticSwatch[];
};

const FAMILIES: Pick<PaletteFamily, 'id' | 'title' | 'description'>[] = [
  {
    id: 'primary',
    title: 'Primary',
    description:
      'Violet brand ramp. primary-700 is the brand colour, primary-800 its pressed state.',
  },
  { id: 'success', title: 'Success', description: 'Greens for positive states.' },
  { id: 'warning', title: 'Warning', description: 'Ambers and oranges for caution.' },
  { id: 'danger', title: 'Danger', description: 'Reds for errors and destructive actions.' },
  { id: 'info', title: 'Info', description: 'Blues and indigos for informational states.' },
  { id: 'accent', title: 'Accent', description: 'Pinks and magentas.' },
  { id: 'haze', title: 'Haze', description: 'Pale blue-greys for soft card washes.' },
  { id: 'neutral', title: 'Neutral', description: 'Greys and near-blacks.' },
  {
    id: 'brand',
    title: 'Client brands',
    description: 'Case study accent colours and the technology brands on the Bliv tech stack.',
  },
  { id: 'white', title: 'White and black', description: 'Base colours.' },
];

const ALPHA_STEP = /-a\d{2}$/;

const aliasTargets = new Map<string, string>(
  [...paletteCss.matchAll(/^\s*--color-([a-z0-9-]+):\s*var\(--color-([a-z0-9-]+)\)/gm)].map(
    (match) => [match[1], match[2]],
  ),
);

function parsePalette(css: string): string[] {
  return [...css.matchAll(/^\s*--color-([a-z0-9-]+):/gm)].map((match) => match[1]);
}

function familyOf(name: string): string {
  const head = name.split('-')[0];
  return head === 'black' ? 'white' : head;
}

function stepOf(name: string): number {
  return Number(name.match(/-(\d+)(?:-a\d{2})?$/)?.[1] ?? -1);
}

function toColor(name: string): PaletteColor {
  const target = aliasTargets.get(name);
  return {
    name: target ? `${name} (${target})` : name,
    token: `--color-${name}`,
    utility: `bg-${name}`,
  };
}

export function paletteFamilies(): PaletteFamily[] {
  const names = parsePalette(paletteCss).filter((name) => !ALPHA_STEP.test(name));
  return FAMILIES.map((family) => ({
    ...family,
    colors: names
      .filter((name) => familyOf(name) === family.id)
      .sort((a, b) => stepOf(a) - stepOf(b) || a.localeCompare(b))
      .map(toColor),
  })).filter((family) => family.colors.length > 0);
}

export function paletteTintGroups(): PaletteFamily[] {
  const names = parsePalette(paletteCss).filter((name) => ALPHA_STEP.test(name));
  return FAMILIES.map((family) => ({
    ...family,
    colors: names
      .filter((name) => familyOf(name) === family.id)
      .sort((a, b) => stepOf(a) - stepOf(b) || a.localeCompare(b))
      .map(toColor),
  })).filter((family) => family.colors.length > 0);
}

const swatch = (name: string, token: string, utility: string): SemanticSwatch => ({
  name,
  token,
  utility,
});

export const SEMANTIC_GROUPS: SemanticGroup[] = [
  {
    title: 'Text',
    description: 'text-fg-* colours. They switch with the theme.',
    swatches: [
      swatch('Default', '--color-fg-default', 'text-fg-default'),
      swatch('Secondary', '--color-fg-secondary', 'text-fg-secondary'),
      swatch('Muted', '--color-fg-muted', 'text-fg-muted'),
      swatch('Primary', '--color-fg-primary', 'text-fg-primary'),
      swatch('On primary', '--color-fg-on-primary', 'text-fg-on-primary'),
      swatch('Inverse', '--color-fg-inverse', 'text-fg-inverse'),
      swatch('Success', '--color-fg-success', 'text-fg-success'),
      swatch('Warning', '--color-fg-warning', 'text-fg-warning'),
      swatch('Danger', '--color-fg-danger', 'text-fg-danger'),
      swatch('Info', '--color-fg-info', 'text-fg-info'),
    ],
  },
  {
    title: 'Surface',
    description: 'bg-bg-* fills for pages, cards and raised layers.',
    swatches: [
      swatch('Canvas', '--color-bg-canvas', 'bg-bg-canvas'),
      swatch('Surface', '--color-bg-surface', 'bg-bg-surface'),
      swatch('Elevated', '--color-bg-elevated', 'bg-bg-elevated'),
      swatch('Raised', '--color-bg-raised', 'bg-bg-raised'),
      swatch('Muted', '--color-bg-muted', 'bg-bg-muted'),
      swatch('Inverse', '--color-bg-inverse', 'bg-bg-inverse'),
      swatch('Primary', '--color-bg-primary', 'bg-bg-primary'),
      swatch('Primary subtle', '--color-bg-primary-subtle', 'bg-bg-primary-subtle'),
    ],
  },
  {
    title: 'Border',
    description: 'border-* strokes.',
    swatches: [
      swatch('Subtle', '--border-color-subtle', 'border-subtle'),
      swatch('Default', '--border-color-default', 'border-default'),
      swatch('Strong', '--border-color-strong', 'border-strong'),
      swatch('Focus', '--border-color-focus', 'border-focus'),
      swatch('Danger', '--border-color-danger', 'border-danger'),
    ],
  },
  {
    title: 'Status',
    description: 'Fills for success, warning, danger and info states.',
    swatches: [
      swatch('Success', '--color-bg-success', 'bg-bg-success'),
      swatch('Success subtle', '--color-bg-success-subtle', 'bg-bg-success-subtle'),
      swatch('Warning subtle', '--color-bg-warning-subtle', 'bg-bg-warning-subtle'),
      swatch('Danger', '--color-bg-danger', 'bg-bg-danger'),
      swatch('Danger subtle', '--color-bg-danger-subtle', 'bg-bg-danger-subtle'),
      swatch('Info subtle', '--color-bg-info-subtle', 'bg-bg-info-subtle'),
    ],
  },
];
