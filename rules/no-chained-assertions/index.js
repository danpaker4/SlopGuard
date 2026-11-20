function isTypeAssertion(node) {
  const type = node?.type;
  return type === 'TSAsExpression' || type === 'TSTypeAssertion';
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      chainedAssertion: 'Avoid chained type assertions.',
    },
  },

  create(context) {
    function checkAssertion(node) {
      if (isTypeAssertion(node.expression) && !isTypeAssertion(node.parent)) {
        context.report({ node, messageId: 'chainedAssertion' });
      }
    }

    return {
      TSAsExpression: checkAssertion,
      TSTypeAssertion: checkAssertion,
    };
  },
};
