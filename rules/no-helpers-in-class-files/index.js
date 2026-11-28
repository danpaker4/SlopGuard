import { unwrapTypeScriptExpression } from '../../utils/declarations.js';

function getExportedNames(statements) {
  const names = new Set();

  for (const statement of statements) {
    if (statement.type === 'ExportNamedDeclaration' && !statement.source && statement.exportKind !== 'type') {
      for (const specifier of statement.specifiers) {
        if (specifier.exportKind !== 'type') {
          names.add(specifier.local.name);
        }
      }
    }

    if (statement.type === 'ExportDefaultDeclaration' || statement.type === 'TSExportAssignment') {
      const value = unwrapTypeScriptExpression(statement.declaration ?? statement.expression);

      if (value.type === 'Identifier') {
        names.add(value.name);
      }
    }
  }

  return names;
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      moveHelper: 'Move {{name}} to a dedicated utils file and import it here.',
    },
  },

  create(context) {
    return {
      Program(node) {
        const hasClass = node.body.some((statement) => (
          statement.type === 'ClassDeclaration' || statement.declaration?.type === 'ClassDeclaration'
        ));

        if (!hasClass) {
          return;
        }

        const exportedNames = getExportedNames(node.body);

        function reportHelper(id) {
          if (id?.type === 'Identifier' && !exportedNames.has(id.name)) {
            context.report({ node: id, messageId: 'moveHelper', data: { name: id.name } });
          }
        }

        for (const statement of node.body) {
          if (statement.type === 'FunctionDeclaration') {
            reportHelper(statement.id);
          }

          if (statement.type === 'VariableDeclaration') {
            for (const declarator of statement.declarations) {
              const initializer = unwrapTypeScriptExpression(declarator.init);

              if (initializer?.type === 'ArrowFunctionExpression' || initializer?.type === 'FunctionExpression') {
                reportHelper(declarator.id);
              }
            }
          }
        }
      },
    };
  },
};
