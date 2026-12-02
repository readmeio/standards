import tsParser from '@typescript-eslint/parser';
import { RuleTester } from 'eslint';

import plugin from '../src';

const ruleTester = new RuleTester({
  languageOptions: {
    parser: tsParser,
    parserOptions: {
      ecmaVersion: 2022,
    },
  },
});

const errorMessage = 'TypeScript is preferred within this codebase.';

ruleTester.run('prefer-typescript', plugin.rules['prefer-typescript'], {
  valid: [
    { filename: 'file.ts', code: '/** this is a TS file */' },
    { filename: 'file.tsx', code: '/** this is a TSX file */' },
    { filename: 'file.cts', code: '/** this is a CTS file */' },
    { filename: 'file.ctsx', code: '/** this is a CTSX file */' },
    { filename: 'file.mts', code: '/** this is a MTS file */' },
    { filename: 'file.mtsx', code: '/** this is a MTSX file */' },
    {
      // ESLint 10's RuleTester registers the rule under `rule-to-test/<name>`.
      filename: 'file.js',
      code: '/* eslint-disable rule-to-test/prefer-typescript */\nconst value = 1;\n',
    },
  ],
  invalid: [
    {
      filename: 'file.js',
      code: '/** this is a JS file */',
      errors: [{ message: errorMessage }],
    },
    {
      filename: 'file.jsx',
      code: '/** this is a JSX file */',
      errors: [{ message: errorMessage }],
    },
    {
      filename: 'file.cjs',
      code: '/** this is a CJS file */',
      errors: [{ message: errorMessage }],
    },
    {
      filename: 'file.cjsx',
      code: '/** this is a CJSX file */',
      errors: [{ message: errorMessage }],
    },
    {
      filename: 'file.mjs',
      code: '/** this is a MJS file */',
      errors: [{ message: errorMessage }],
    },
    {
      filename: 'file.mjsx',
      code: '/** this is a MJSX file */',
      errors: [{ message: errorMessage }],
    },
  ],
});
