import { hasBlankLineBefore } from '../../utils/statement-padding.js';

export default {
  meta: {
    type: 'layout',
    schema: [],
    messages: {
      missingBefore: 'Add a blank line before this if statement.',
      missingAfter: 'Add a blank line after this if statement.',
    },
  },

  create(context) {
    const { sourceCode } = context;

    function checkPadding(statementAfterGap, ifStatement, messageId) {
      if (!hasBlankLineBefore(statementAfterGap, sourceCode)) {
        context.report({ node: ifStatement, messageId });
      }
    }

    function checkStatements(statements) {
      for (const [index, statement] of statements.entries()) {
        const previous = statements[index - 1];
        if (!previous) {
          continue;
        }

        if (statement.type === 'IfStatement') {
          checkPadding(statement, statement, 'missingBefore');
        } else if (previous.type === 'IfStatement') {
          checkPadding(statement, previous, 'missingAfter');
        }
      }
    }

    function checkBody(node) {
      checkStatements(node.body);
    }

    return {
      Program: checkBody,
      BlockStatement: checkBody,
      SwitchCase(node) {
        checkStatements(node.consequent);
      },
    };
  },
};
