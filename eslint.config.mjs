// eslint-config-next 16 ships flat configs; the previous FlatCompat bridge
// crashed ("Converting circular structure to JSON") on every file.
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

// A class string containing a loose size, weight, line-height or tracking utility (or a pixel/rem font
// size), as a word of its own: text-sm, text-2xl, font-medium, leading-tight, tracking-[-0.5px],
// text-[1.625rem]. Tokens (text-body-md, text-display-sm...) do not match: they are not on this list.
const LOOSE_TYPE =
  '/(^|[\\s:])(text-(xs|sm|base|lg|xl|[2-9]xl)|font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)|leading-[^\\s]+|tracking-[^\\s]+|text-\\[[0-9.]+(px|rem|em)\\])($|\\s)/';

const eslintConfig = [
  { ignores: ['.next/**', 'node_modules/**', 'public/**', 'design/**', 'src/migrations/**'] },
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      // Internal links are plain anchors in most of the site on purpose (they were written while
      // two root layouts coexisted). The rule only knows the pages directory.
      '@next/next/no-html-link-for-pages': 'off',
      '@typescript-eslint/ban-ts-comment': 'warn',
      '@typescript-eslint/no-empty-object-type': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: false,
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^(_|ignore)',
        },
      ],
    },
  },

  // The type rules (DESIGN.md, "Type"). Every page and every shared component takes its text size,
  // weight, line-height and tracking from ONE token (text-display-*, text-title-*, text-body-*,
  // text-caption*, text-nav-link), never from loose utilities. Loose ones are how text drifts off the
  // scale. A new page folder is covered the day it is created. Excluded: the ui/ folder (the shadcn
  // primitives set their own: a button is 14/500/line 1) and the wordmark (a logo, outside the scale).
  {
    files: ['src/app/(frontend)/**/*.{ts,tsx}', 'src/app/components/**/*.{ts,tsx}'],
    ignores: ['src/app/components/ui/**', 'src/app/components/wordmark/**'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: `Literal[value=${LOOSE_TYPE}], TemplateElement[value.raw=${LOOSE_TYPE}]`,
          message:
            'Off-scale text style. Use one design-system token (text-display-xl/lg/md/sm, text-title-lg/md/sm, text-body-md/sm, text-caption, text-caption-uppercase, text-nav-link) instead of loose size, weight, line-height or tracking utilities. See design-system/claude-system.md.',
        },
      ],
    },
  },
];

export default eslintConfig;
