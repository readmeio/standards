import { defineConfig } from 'oxfmt';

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
});
