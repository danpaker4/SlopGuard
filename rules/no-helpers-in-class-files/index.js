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

const moduleLocationIdentifiers = new Set(['__dirname', '__filename']);

function isModuleLocation(node) {
  if (node.type === 'MetaProperty') {
    return node.meta.name === 'import' && node.property.name === 'meta';
  }

  return node.type === 'Identifier' && moduleLocationIdentifiers.has(node.name);
}

function usesModuleLocation(node) {
  if (!node || typeof node.type !== 'string') {
    return false;
  }

  if (isModuleLocation(node)) {
    return true;
  }

  return Object.entries(node).some(([key, value]) => {
    if (key === 'parent' || !value || typeof value !== 'object') {
      return false;
    }

    return Array.isArray(value) ? value.some(usesModuleLocation) : usesModuleLocation(value);
  });
}

function reportNamedHelper(context, id) {
  context.report({ node: id, messageId: 'moveHelper', data: { name: id.name } });
}

function reportVariable(context, declarator) {
  const initializer = unwrapTypeScriptExpression(declarator.init);

  if (usesModuleLocation(initializer)) {
    return;
  }

  if (declarator.id.type !== 'Identifier') {
    context.report({ node: declarator.id, messageId: 'moveDestructuredValue' });
    return;
  }

  const messageId = isFunctionExpression(initializer) ? 'moveHelper' : 'moveValue';
  context.report({ node: declarator.id, messageId, data: { name: declarator.id.name } });
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      moveHelper: 'Move {{name}} to a dedicated utils file.',
      moveDefaultHelper: 'Move the exported function to a dedicated utils file.',
      moveValue: 'Move {{name}} to a dedicated consts or utils file.',
      moveDestructuredValue: 'Move this declaration to a dedicated consts or utils file.',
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

          if (declaration?.type === 'VariableDeclaration' && !declaration.declare) {
            for (const declarator of declaration.declarations) {
              reportVariable(context, declarator);
            }
          }
        }
      },
    };
  },
};
