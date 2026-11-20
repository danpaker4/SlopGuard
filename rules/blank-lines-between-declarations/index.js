import { hasBlankLineBefore } from '../../utils/statement-padding.js';

const functionTypes = new Set([
  'ArrowFunctionExpression',
  'FunctionDeclaration',
  'FunctionExpression',
]);

function isInsideFunction(node) {
  const { parent } = node;
  if (!parent) {
    return false;
  }

  return functionTypes.has(parent.type) || isInsideFunction(parent);
}

function requiresPadding(statement) {
  const declaration = statement.type === 'ExportNamedDeclaration' || statement.type === 'ExportDefaultDeclaration'
    ? statement.declaration
    : statement;

  switch (declaration?.type) {
    case 'FunctionDeclaration':
    case 'TSDeclareFunction':
    case 'TSInterfaceDeclaration':
    case 'TSTypeAliasDeclaration':
      return true;
    case 'VariableDeclaration':
      return declaration.kind === 'const' && !isInsideFunction(statement);
    default:
      return false;
  }
}

export default {
  meta: {
    type: 'layout',
    schema: [],
    messages: {
      missingBlankLine: 'Add a blank line between these declarations.',
    },
  },
  create(context) {
    const { sourceCode } = context;

    function checkStatements(statements) {
      for (const [index, statement] of statements.entries()) {
        const previous = statements[index - 1];
        if (
          previous && requiresPadding(previous) && requiresPadding(statement) &&
          !hasBlankLineBefore(statement, sourceCode)
        ) {
          context.report({ node: statement, messageId: 'missingBlankLine' });
        }
      }
    }

    function checkBody(node) {
      checkStatements(node.body);
    }

    return {
      Program: checkBody,
      BlockStatement: checkBody,
      StaticBlock: checkBody,
      TSModuleBlock: checkBody,
      SwitchCase(node) {
        checkStatements(node.consequent);
      },
    };
  },
};
