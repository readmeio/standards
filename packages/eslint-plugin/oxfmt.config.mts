import { defineConfig } from 'oxfmt';

// Duplicated from `@readme/oxlint-config/oxfmt` because that package depends on this one, and
// importing it here would create a circular dependency. Keep the two in sync.
export default defineConfig({
  arrowParens: 'avoid',
  printWidth: 120,
  singleQuote: true,
  sortImports: {
    groups: ['type', 'builtin', 'external', 'internal', 'parent', 'sibling', 'index'],

    ignoreCase: true,
    newlinesBetween: true,
    order: 'asc',
    sortSideEffects: true,
  },
  ignorePatterns: ['CHANGELOG.md'],
});
