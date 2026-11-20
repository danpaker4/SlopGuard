import { basename } from 'node:path';
import { getFileLevelConst, unwrapTypeScriptExpression } from '../../utils/declarations.js';
import { isZodSchema } from '../../utils/zod-schema.js';

function isFunctionInitializer(initializer) {
  const expression = unwrapTypeScriptExpression(initializer);
  return expression?.type === 'ArrowFunctionExpression' || expression?.type === 'FunctionExpression';
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      wrongFilename: "Declare file-level constants in a file with '.consts' in its name.",
    },
  },

  create(context) {
    if (/\.consts(?:\.|$)/u.test(basename(context.physicalFilename))) {
      return {};
    }

    return {
      VariableDeclaration(node) {
        const declaration = getFileLevelConst(node);
        if (!declaration) {
          return;
        }

        const hasConstant = node.declarations.some(declarator => (
          declarator.id.type !== 'Identifier' ||
          (!isFunctionInitializer(declarator.init) && !isZodSchema(declarator.init, context.sourceCode))
        ));
        if (hasConstant) {
          context.report({ node: declaration, messageId: 'wrongFilename' });
        }
      },
    };
  },
};
