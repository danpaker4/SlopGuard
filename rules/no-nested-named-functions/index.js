import { getEnclosingFunction, unwrapTypeScriptExpression } from '../../utils/declarations.js';

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      nestedNamedFunction: 'Move {{name}} out of the enclosing function and pass in the values it needs.',
    },
  },

  create(context) {
    const { sourceCode } = context;

    function reportNestedFunction(node) {
      if (node.id?.type === 'Identifier' && getEnclosingFunction(node, sourceCode)) {
        context.report({ node: node.id, messageId: 'nestedNamedFunction', data: { name: node.id.name } });
      }
    }

    return {
      FunctionDeclaration: reportNestedFunction,
      VariableDeclarator(node) {
        const initializer = unwrapTypeScriptExpression(node.init);

        if (initializer?.type === 'ArrowFunctionExpression' || initializer?.type === 'FunctionExpression') {
          reportNestedFunction(node);
        }
      },
    };
  },
};
