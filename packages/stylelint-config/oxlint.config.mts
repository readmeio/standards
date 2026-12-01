import oxlintConfig from '@readme/oxlint-config';
import oxlintConfigVitest from '@readme/oxlint-config/testing/vitest';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [oxlintConfig, oxlintConfigVitest],
  overrides: [
    {
      // The published stylelint config is CommonJS so consumers can `require` it.
      files: ['src/**/*.js'],
      env: {
        commonjs: true,
      },
    },
  ],
});
