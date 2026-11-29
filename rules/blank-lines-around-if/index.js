import { reportMissingBlankLineBefore, withoutEmptyStatements } from '../../utils/statement-padding.js';

export default {
  meta: {
    type: 'layout',
    fixable: 'whitespace',
    schema: [],
    messages: {
      missingBefore: 'Add a blank line before this if statement.',
      missingAfter: 'Add a blank line after this if statement.',
    },
  },

  create(context) {
    function checkStatements(statements) {
      const paddedStatements = withoutEmptyStatements(statements);

      for (const [index, statement] of paddedStatements.entries()) {
        const previous = paddedStatements[index - 1];
        if (!previous) {
          continue;
        }

        if (statement.type === 'IfStatement') {
          reportMissingBlankLineBefore(context, statement, 'missingBefore');
        } else if (previous.type === 'IfStatement') {
          reportMissingBlankLineBefore(context, statement, 'missingAfter', previous);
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
