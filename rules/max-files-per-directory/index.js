import { readdirSync } from 'node:fs';
import { dirname, isAbsolute } from 'node:path';

export default {
  meta: {
    type: 'suggestion',
    schema: [{
      type: 'object',
      properties: { max: { type: 'integer', minimum: 0 } },
      additionalProperties: false,
    }],
    messages: {
      tooManyFiles: 'This directory contains {{count}} files. The maximum is {{max}}.',
    },
  },

  create(context) {
    const filename = context.physicalFilename;
    if (!isAbsolute(filename)) {
      return {};
    }

    const { max = 8 } = context.options[0] ?? {};

    return {
      Program(node) {
        let entries;
        try {
          entries = readdirSync(dirname(filename), { withFileTypes: true });
        } catch (error) {
          if (error.code === 'ENOENT' || error.code === 'ENOTDIR') {
            return;
          }

          throw error;
        }

        const count = entries.filter(entry => entry.isFile()).length;
        if (count > max) {
          const { sourceCode } = context;
          const location = sourceCode.getFirstToken(node)?.loc.start
            ?? sourceCode.getLocFromIndex(Math.max(0, sourceCode.text.length - 1));
          context.report({
            loc: location,
            messageId: 'tooManyFiles',
            data: { count, max },
          });
        }
      },
    };
  },
};
