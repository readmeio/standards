import type { Rule } from 'eslint';
import type * as ESTree from 'estree';

import path from 'node:path';

import { getDocURL } from '../lib/utils';

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Prefer using pure Javascript within a codebase.',
      url: getDocURL('prefer-javascript'),
    },
  },
  create(context) {
    return {
      Program(node) {
        const filename = context.physicalFilename;
        const extension = path.extname(filename);

        if (extension.match(/\.(c|m)?tsx?$/)) {
          const program = node as ESTree.Program;
          // ESLint 10 includes leading comments in `Program.range`. Reporting on the first
          // statement keeps a file-level `eslint-disable` comment attached to the error.
          context.report({
            node: program.body[0] ?? node,
            message: 'Pure Javascript is preferred within this codebase.',
          });
        }
      },
    };
  },
};

export default rule;
