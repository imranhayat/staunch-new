import { readdirSync } from 'node:fs';

import js from '@eslint/js';
import importPlugin from 'eslint-plugin-import';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import testingLibrary from 'eslint-plugin-testing-library';
import prettierConfig from 'eslint-config-prettier/flat';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// One-way imports: shared -> features -> routes/layouts. Features never import
// each other or the layouts. Compose them in app/routes and app/layouts.
const featureNames = readdirSync('app/features', { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const restrict = (patterns) => ({
  'no-restricted-imports': ['error', { patterns }],
});

const boundaryConfigs = [
  {
    files: ['app/shared/**/*.{ts,tsx}'],
    rules: restrict([
      {
        group: ['@/features/*', '@/layouts/*'],
        message: 'shared code cannot import features or layouts.',
      },
    ]),
  },
  {
    // Design-system UI sits below the site motion library: `shared/motion` imports `shared/ui`, never the reverse.
    // Motion pieces that `shared/ui` needs live in `shared/ui/motion`.
    files: ['app/shared/ui/**/*.{ts,tsx}'],
    rules: restrict([
      {
        group: ['@/features/*', '@/layouts/*'],
        message: 'shared code cannot import features or layouts.',
      },
      {
        group: ['@/shared/motion', '@/shared/motion/*'],
        message: 'shared/ui cannot import shared/motion. Put the piece in shared/ui/motion.',
      },
    ]),
  },
  {
    files: ['app/features/**/*.{ts,tsx}'],
    rules: restrict([
      {
        group: ['@/layouts/*'],
        message: 'features cannot import layouts. Move shared pieces to app/shared.',
      },
    ]),
  },
  ...featureNames.map((name) => ({
    files: [`app/features/${name}/**/*.{ts,tsx}`],
    rules: restrict([
      {
        group: ['@/layouts/*'],
        message: 'features cannot import layouts. Move shared pieces to app/shared.',
      },
      {
        group: featureNames
          .filter((other) => other !== name)
          .map((other) => `@/features/${other}*`),
        message:
          'features cannot import other features. Compose them in app/routes or app/layouts.',
      },
    ]),
  })),
];

// Motion lives in layouts and shared primitives (spec 007, .claude/rules/motion.md). A page or feature never
// picks its own entrance; it gets the one its layout or component already plays.
const MOTION_CLASS =
  '(^|\\s)(animate-in|animate-out|animate-\\[|enter-(fade|rise|slide|pop|scale))';
// Design tokens only (spec 019): no arbitrary pixel values such as w-[27px] or [--x:12px] in class strings. Use the numeric
// scale (w-7), a size/radius/text/blur token, or --spacing(N) inside calc() and clamp().
const ARBITRARY_PX = '(^|[\\s:-])\\[[^\\]\\s]*[0-9]px[^\\]\\s]*\\]';
const pxSelectors = [
  'Literal[value=/' + ARBITRARY_PX + '/]',
  'TemplateElement[value.raw=/' + ARBITRARY_PX + '/]',
].map((selector) => ({
  selector,
  message:
    'No arbitrary pixel values in class names. Use the numeric scale (w-7), a design token, or --spacing(N) inside calc() and clamp() (see .claude/rules/design-tokens.md).',
}));
const pxConfig = {
  files: ['app/shared/**/*.{ts,tsx}', 'app/layouts/**/*.{ts,tsx}'],
  rules: { 'no-restricted-syntax': ['error', ...pxSelectors] },
};

const motionConfig = {
  files: ['app/features/**/*.{ts,tsx}', 'app/routes/**/*.{ts,tsx}'],
  rules: {
    'no-restricted-syntax': [
      'error',
      ...pxSelectors,
      ...[
        'Literal[value=/' + MOTION_CLASS + '/]',
        'TemplateElement[value.raw=/' + MOTION_CLASS + '/]',
      ].map((selector) => ({
        selector,
        message:
          'No entrance animation classes in features or routes. Layouts and shared/ui own motion (see .claude/rules/motion.md).',
      })),
    ],
  },
};

export default tseslint.config(
  {
    ignores: [
      'build/**',
      '.react-router/**',
      'node_modules/**',
      'playwright-report/**',
      'test-results/**',
      '.claude/**',
      'design/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: {
      import: importPlugin,
      'jsx-a11y': jsxA11y,
      react,
      'react-hooks': reactHooks,
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.configs.recommended.rules,
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowInterfaces: 'with-single-extends' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'import/no-duplicates': 'error',
      'simple-import-sort/exports': 'error',
      'simple-import-sort/imports': 'error',
      'react/prop-types': 'off',
      // React Router's typed route props are destructured even when unused, e.g.
      // `function LoginRoute({}: Route.ComponentProps)`.
      'no-empty-pattern': 'off',
      // Downgraded from 'error' on first enable: pre-existing findings across
      // shared UI / hooks that need a deliberate follow-up pass, not a blind fix.
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/refs': 'warn',
      'jsx-a11y/no-static-element-interactions': 'warn',
      'jsx-a11y/no-autofocus': 'warn',
      'jsx-a11y/label-has-associated-control': 'warn',
      'jsx-a11y/role-supports-aria-props': 'warn',
      'jsx-a11y/interactive-supports-focus': 'warn',
      'jsx-a11y/click-events-have-key-events': 'warn',
    },
    settings: {
      react: { version: 'detect' },
    },
  },
  {
    files: ['scripts/**/*.{js,mjs}', '*.config.{js,mjs}'],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    files: ['scripts/design/*.{js,mjs}'],
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
    },
  },
  {
    files: ['**/*.test.{ts,tsx}'],
    plugins: { 'testing-library': testingLibrary },
    rules: {
      ...testingLibrary.configs.react.rules,
    },
  },
  {
    // Playwright fixtures call `use(...)`, which is not a React hook.
    files: ['e2e/**/*.ts'],
    rules: {
      'react-hooks/rules-of-hooks': 'off',
    },
  },
  ...boundaryConfigs,
  pxConfig,
  motionConfig,
  prettierConfig,
);
