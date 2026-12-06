import { basename } from 'node:path';
import { getFileLevelConst, unwrapTypeScriptExpression } from '../../utils/declarations.js';
import { containsRuntimeSchema } from '../../utils/runtime-schema.js';

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      wrongFilename: "Declare file-level schemas in a file with a 'schemas' filename segment.",
    },
  },

  create(context) {
    if (/(?:^|\.)schemas(?:\.|$)/u.test(basename(context.physicalFilename))) {
      return {};
    }

    return {
      VariableDeclaration(node) {
        const declaration = getFileLevelConst(node);
        if (declaration && node.declarations.some(declarator => (
          declarator.id.type === 'Identifier' && containsRuntimeSchema(declarator.init, context.sourceCode)
        ))) {
          context.report({ node: declaration, messageId: 'wrongFilename' });
        }
      },
      ExportDefaultDeclaration(node) {
        const value = unwrapTypeScriptExpression(node.declaration);
        if (value.type !== 'Identifier' && containsRuntimeSchema(value, context.sourceCode)) {
          context.report({ node, messageId: 'wrongFilename' });
        }
      },
    };
  },
};
