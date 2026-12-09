import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import importHelpers from 'eslint-plugin-import-helpers'
import preferArrowFunctions from 'eslint-plugin-prefer-arrow-functions'
import prettierPlugin from 'eslint-plugin-prettier'
import { defineConfig, globalIgnores } from 'eslint/config'

// Acessibilidade: as regras do jsx-a11y (já vem com o eslint-config-next) como erro. Detalhe em
// docs/patterns/acessibilidade.md.
const A11Y_RULES = [
  'aria-props',
  'aria-proptypes',
  'aria-role',
  'aria-unsupported-elements',
  'role-has-required-aria-props',
  'role-supports-aria-props',
  'no-redundant-roles',
  'no-interactive-element-to-noninteractive-role',
  'aria-activedescendant-has-tabindex',
  'no-aria-hidden-on-focusable',
  'tabindex-no-positive',
  'no-access-key',
  'mouse-events-have-key-events',
  'alt-text',
  'img-redundant-alt',
  'anchor-is-valid',
  'iframe-has-title',
  'html-has-lang',
  'media-has-caption',
  'scope',
  'autocomplete-valid',
  'no-distracting-elements',
]

// O `useReducedMotion` é o do projeto (`@/hooks/use-reduced-motion`), que lê `lib/reduced-motion.ts`: o do `motion`
// não conversa com o GSAP nem com o Lenis. Ver docs/patterns/movimento.md.
const REDUCED_MOTION_IMPORT_MESSAGE =
  'Use o useReducedMotion do projeto (@/hooks/use-reduced-motion). Ver docs/patterns/movimento.md.'
const restrictedImports = [
  ...['motion/react', 'motion/react-client', 'motion', 'framer-motion'].map((name) => ({
    name,
    importNames: ['useReducedMotion'],
    message: REDUCED_MOTION_IMPORT_MESSAGE,
  })),
  // O GSAP sai sempre de `@/lib/gsap`, que registra os plugins uma vez só.
  ...['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText', 'gsap/InertiaPlugin', '@gsap/react'].map((name) => ({
    name,
    message: 'Importe o GSAP de @/lib/gsap (registro único dos plugins). Ver docs/patterns/movimento.md.',
  })),
]

// A mídia de reduzir movimento só é lida em `lib/reduced-motion.ts`.
const REDUCED_MOTION_QUERY_MESSAGE =
  'Leia a preferência de movimento por lib/reduced-motion.ts (prefersReducedMotion, subscribeReducedMotion).'
/* eslint-disable no-restricted-syntax */
const noRawReducedMotionQuery = [
  { selector: 'Literal[value=/prefers-reduced-motion/]', message: REDUCED_MOTION_QUERY_MESSAGE },
  { selector: 'TemplateElement[value.raw=/prefers-reduced-motion/]', message: REDUCED_MOTION_QUERY_MESSAGE },
]
/* eslint-enable no-restricted-syntax */

const noDefaultExport = {
  selector: 'ExportDefaultDeclaration',
  message: 'Use named export (export const X = …). `export default` só nas convenções do App Router e em configs.',
}

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    name: 'site/a11y',
    files: ['**/*.{js,jsx,mjs,ts,tsx,mts,cts}'],
    rules: Object.fromEntries(A11Y_RULES.map((rule) => [`jsx-a11y/${rule}`, 'error'])),
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'coverage/**', 'next-env.d.ts', '.claude/**', '.agents/**']),
  {
    plugins: {
      prettier: prettierPlugin,
      'import-helpers': importHelpers,
      'prefer-arrow-functions': preferArrowFunctions,
    },
    rules: {
      'prettier/prettier': 'error',
      '@typescript-eslint/no-explicit-any': 'warn',
      'react-hooks/exhaustive-deps': 'warn',
      'no-console': 'warn',
      // Declaração em arrow function const (auto-fixável: `eslint --fix` e o pre-commit convertem).
      'prefer-arrow-functions/prefer-arrow-functions': 'error',
      'prefer-arrow-callback': 'warn',
      'no-restricted-syntax': ['error', ...noRawReducedMotionQuery],
      'no-restricted-imports': ['error', { paths: restrictedImports }],
      'import-helpers/order-imports': [
        'warn',
        {
          newlinesBetween: 'always',
          groups: [['/^react/', '/^next/', '/^@next/'], 'module', '/^@\//', ['parent', 'sibling', 'index']],
          alphabetize: { order: 'asc', ignoreCase: true },
        },
      ],
    },
  },
  // Named export nas pastas de código: `export default` só nas convenções do App Router e em configs.
  {
    files: [
      'components/**/*.{ts,tsx}',
      'lib/**/*.{ts,tsx}',
      'hooks/**/*.{ts,tsx}',
      'content/**/*.{ts,tsx}',
      'config/**/*.{ts,tsx}',
      'env/**/*.{ts,tsx}',
      'app/**/components/**/*.{ts,tsx}',
    ],
    rules: {
      'no-restricted-syntax': ['error', noDefaultExport, ...noRawReducedMotionQuery],
    },
  },
  // `lib/reduced-motion.ts` é a única leitura da mídia de reduzir movimento.
  {
    files: ['lib/reduced-motion.ts'],
    rules: {
      'no-restricted-syntax': ['error', noDefaultExport],
    },
  },
  // `lib/gsap.ts` é o único lugar que importa o GSAP direto do pacote.
  {
    files: ['lib/gsap.ts'],
    rules: {
      'no-restricted-imports': 'off',
    },
  },
  {
    files: ['*.config.{js,cjs,mjs,ts,cts,mts}', 'commitlint.config.mjs'],
    rules: {
      'import/no-anonymous-default-export': 'off',
    },
  },
  // Lint com tipos: `Promise` solta (sem await/void/.catch) engole erro e vira unhandled rejection.
  {
    files: ['**/*.{ts,tsx}'],
    ignores: ['**/*.d.ts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
    },
  },
])

export default eslintConfig
