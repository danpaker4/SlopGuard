import { reportMissingBlankLineBefore } from '../../utils/statement-padding.js';

function followsAnotherStatement(node) {
  const { parent } = node;
  if (parent.type === 'BlockStatement') {
    return parent.body[0] !== node;
  }

  return parent.type === 'SwitchCase' && parent.consequent[0] !== node;
}

export default {
  meta: {
    type: 'layout',
    fixable: 'whitespace',
    schema: [],
    messages: {
      missingBlankLine: 'Add a blank line before this return statement.',
    },
  },

  create(context) {
    return {
      ReturnStatement(node) {
        if (followsAnotherStatement(node)) {
          reportMissingBlankLineBefore(context, node, 'missingBlankLine');
        }
      },
    };
  },
};
