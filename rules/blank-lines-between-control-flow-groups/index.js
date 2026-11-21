import { hasBlankLineBefore } from '../../utils/statement-padding.js';

const controlFlowStatements = new Set([
  'DoWhileStatement',
  'ForInStatement',
  'ForOfStatement',
  'ForStatement',
  'SwitchStatement',
  'TryStatement',
  'WhileStatement',
]);

function getStatementGroup(statement) {
  switch (statement.type) {
    case 'VariableDeclaration':
      return 'declaration';
    case 'ExportNamedDeclaration':
      return statement.declaration?.type === 'VariableDeclaration' ? 'declaration' : undefined;
    case 'ExpressionStatement': {
      const { directive } = statement;
      return directive === undefined || directive === null ? 'expression' : undefined;
    }
    case 'LabeledStatement':
      return getStatementGroup(statement.body);
    default:
      return controlFlowStatements.has(statement.type) ? 'controlFlow' : undefined;
  }
}

function requiresPadding(previous, current) {
  if (previous.type === 'IfStatement' || current.type === 'IfStatement' || current.type === 'ReturnStatement') {
    return false;
  }

  const previousGroup = getStatementGroup(previous);
  const currentGroup = getStatementGroup(current);
  return previousGroup === 'controlFlow' || currentGroup === 'controlFlow' || (
    (previousGroup === 'declaration' && currentGroup === 'expression') ||
    (previousGroup === 'expression' && currentGroup === 'declaration')
  );
}

export default {
  meta: {
    type: 'layout',
    schema: [],
    messages: {
      missingBlankLine: 'Add a blank line between these control-flow groups.',
    },
  },

  create(context) {
    const { sourceCode } = context;

    function checkStatements(statements) {
      for (const [index, statement] of statements.entries()) {
        const previous = statements[index - 1];
        if (previous && requiresPadding(previous, statement) && !hasBlankLineBefore(statement, sourceCode)) {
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
