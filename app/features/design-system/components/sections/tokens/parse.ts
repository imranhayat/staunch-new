import blurCss from '@/shared/styles/tokens/blur.css?raw';
import gradientsCss from '@/shared/styles/tokens/gradients.css?raw';
import radiusCss from '@/shared/styles/tokens/radius.css?raw';
import shadowCss from '@/shared/styles/tokens/shadow.css?raw';
import spacingCss from '@/shared/styles/tokens/spacing.css?raw';
import timingCss from '@/shared/styles/tokens/timing.css?raw';
import typographyCss from '@/shared/styles/tokens/typography.css?raw';
import zIndexCss from '@/shared/styles/tokens/z-index.css?raw';

export type Token = { name: string; value: string };

export type TextToken = {
  name: string;
  size: string;
  line: string;
  tracking: string | null;
  phone: string | null;
  small: string | null;
};

const stripComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '');

function declarations(css: string): Token[] {
  return [...stripComments(css).matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)].map((match) => ({
    name: match[1],
    value: match[2].replace(/\s+/g, ' ').trim(),
  }));
}

function withPrefix(css: string, prefix: string): Token[] {
  return declarations(css).filter((token) => token.name.startsWith(prefix));
}

const isAlias = (token: Token) => token.value.startsWith('var(');

export const radiusTokens = () => withPrefix(radiusCss, '--radius-');
export const blurTokens = () => withPrefix(blurCss, '--blur-');
export const gradientTokens = () => declarations(gradientsCss);
export const durationTokens = () => withPrefix(timingCss, '--duration-');
export const easeTokens = () => withPrefix(timingCss, '--ease-');
export const layerTokens = () => withPrefix(zIndexCss, '--z-');
export const spaceTokens = () => withPrefix(spacingCss, '--space-');
export const sizeTokens = () => withPrefix(spacingCss, '--size-').filter((t) => !isAlias(t));
export const containerTokens = () =>
  withPrefix(spacingCss, '--container-').filter((t) => !isAlias(t));

export function shadowTokens(): Token[] {
  const css = stripComments(shadowCss);
  const theme = css.slice(0, css.indexOf('@theme inline'));
  const named = declarations(theme).filter(
    (token) => /^--(shadow|inset-shadow|text-shadow)-/.test(token.name) && !isAlias(token),
  );
  const live = ['--shadow-sm', '--shadow-md', '--shadow-popup', '--shadow-focus'].map((name) => ({
    name,
    value: 'changes with the theme',
  }));
  return [...live, ...named];
}

function mediaOverrides(css: string, width: number): Map<string, string> {
  const block = css.match(
    new RegExp(`@media \\(max-width: ${width}px\\)\\s*\\{\\s*:root\\s*\\{([^}]*)\\}`),
  );
  return new Map(declarations(block?.[1] ?? '').map((token) => [token.name, token.value]));
}

export function textTokens(): TextToken[] {
  const css = stripComments(typographyCss);
  const theme = css.slice(0, css.indexOf('@media'));
  const all = new Map(declarations(theme).map((token) => [token.name, token.value]));
  const phone = mediaOverrides(css, 639);
  const small = mediaOverrides(css, 379);
  const describe = (name: string, table: Map<string, string>) => {
    const size = table.get(`--text-${name}`);
    const line = table.get(`--text-${name}--line-height`);
    return size || line
      ? `${size ?? all.get(`--text-${name}`)} / ${line ?? all.get(`--text-${name}--line-height`)}`
      : null;
  };
  return [...all.keys()]
    .filter((key) => /^--text-[a-z0-9-]+$/.test(key))
    .map((key) => {
      const name = key.slice('--text-'.length);
      return {
        name,
        size: all.get(key) ?? '',
        line: all.get(`${key}--line-height`) ?? '',
        tracking: all.get(`${key}--letter-spacing`) ?? null,
        phone: describe(name, phone),
        small: describe(name, small),
      };
    });
}
