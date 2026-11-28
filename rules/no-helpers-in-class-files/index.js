import { unwrapTypeScriptExpression } from '../../utils/declarations.js';

function getDeclaration(statement) {
  if (statement.type === 'ExportNamedDeclaration' || statement.type === 'ExportDefaultDeclaration') {
    return unwrapTypeScriptExpression(statement.declaration);
  }

  if (statement.type === 'TSExportAssignment') {
    return unwrapTypeScriptExpression(statement.expression);
  }

  return statement;
}

function isFunctionExpression(expression) {
  return expression?.type === 'ArrowFunctionExpression' || expression?.type === 'FunctionExpression';
}

function reportNamedHelper(context, id) {
  context.report({ node: id, messageId: 'moveHelper', data: { name: id.name } });
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      moveHelper: 'Move {{name}} to a dedicated utils file.',
      moveDefaultHelper: 'Move the exported function to a dedicated utils file.',
    },
  },

  create(context) {
    return {
      Program(node) {
        const declarations = node.body.map(getDeclaration);
        const hasClass = declarations.some((declaration) => declaration?.type === 'ClassDeclaration');

        if (!hasClass) {
          return;
        }

        for (const declaration of declarations) {
          if (declaration?.type === 'FunctionDeclaration' || isFunctionExpression(declaration)) {
            if (declaration.id) {
              reportNamedHelper(context, declaration.id);
            } else {
              context.report({ node: declaration, messageId: 'moveDefaultHelper' });
            }
          }

          if (declaration?.type === 'VariableDeclaration') {
            for (const declarator of declaration.declarations) {
              const initializer = unwrapTypeScriptExpression(declarator.init);

              if (declarator.id.type === 'Identifier' && isFunctionExpression(initializer)) {
                reportNamedHelper(context, declarator.id);
              }
            }
          }
        }
      },
    };
  },
};
