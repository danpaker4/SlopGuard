import { basename } from 'node:path';

const typeScriptWrappers = new Set([
  'TSAsExpression',
  'TSInstantiationExpression',
  'TSNonNullExpression',
  'TSSatisfiesExpression',
  'TSTypeAssertion',
]);

function isFunctionInitializer(initializer) {
  let expression = initializer;
  while (typeScriptWrappers.has(expression?.type)) {
    expression = expression.expression;
  }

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
        if (node.kind !== 'const') {
          return;
        }

        const declaration = node.parent.type === 'ExportNamedDeclaration' ? node.parent : node;
        if (declaration.parent.type !== 'Program') {
          return;
        }

        const hasConstant = node.declarations.some(declarator => (
          declarator.id.type !== 'Identifier' || !isFunctionInitializer(declarator.init)
        ));
        if (hasConstant) {
          context.report({ node: declaration, messageId: 'wrongFilename' });
        }
      },
    };
  },
};
