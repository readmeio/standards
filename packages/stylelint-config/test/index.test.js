import fs from 'node:fs';
import path from 'node:path';

import stylelint from 'stylelint';
import { beforeEach, describe, expect, it } from 'vitest';

import * as config from '../src';

const invalidScss = fs.readFileSync(path.join(import.meta.dirname, './invalid.scss'), 'utf-8');
const validScss = fs.readFileSync(path.join(import.meta.dirname, './valid.scss'), 'utf-8');

describe('stylelint-config', () => {
  let data;
  let warnings;

  describe('with a valid file', () => {
    beforeEach(async () => {
      data = await stylelint.lint({
        code: validScss,
        config,
      });
      ({ warnings } = data.results[0]);
    });

    it('has no errors', () => {
      expect(data.errored).toBe(false);
    });

    it('flags no warnings', () => {
      expect(warnings).toHaveLength(0);
    });
  });

  describe('with an invalid file and auto-fix enabled', () => {
    beforeEach(async () => {
      data = await stylelint.lint({
        code: invalidScss,
        config,
        fix: true,
      });
      ({ warnings } = data.results[0]);
    });

    it('matches the auto-fixed snapshot', () => {
      expect(data.code).toMatchSnapshot();
    });

    it('has errors', () => {
      expect(data.errored).toBe(true);
    });

    it('flags warnings', () => {
      expect(warnings).toContainEqual(
        expect.objectContaining({
          text: expect.stringMatching(/scss\/dollar-variable-pattern/),
        }),
      );
      expect(warnings).toContainEqual(
        expect.objectContaining({
          text: expect.stringMatching(/color-function-notation/),
        }),
      );
      expect(warnings).toContainEqual(
        expect.objectContaining({
          text: expect.stringMatching(/selector-id-pattern/),
        }),
      );
      expect(warnings).toContainEqual(
        expect.objectContaining({
          text: expect.stringMatching(/selector-max-id/),
        }),
      );
    });

    it('expects no more than 1 id selector', () => {
      expect(warnings.some(w => w.rule === 'selector-max-id')).toBe(true);
    });

    it('expects id pattern to be either kebab-case or TitleCase', () => {
      expect(warnings.some(w => w.rule === 'selector-id-pattern')).toBe(true);
    });

    it('auto-fixes "selector-not-notation" to "simple" pattern', () => {
      expect(data.code).toContain('&:not(.one):not(.two):not(.three)');
    });
  });
});
