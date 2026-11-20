const comparisonMessages = {
  '==': 'preferIsNil',
  '===': 'preferIsNil',
  '!=': 'preferNegatedIsNil',
  '!==': 'preferNegatedIsNil',
};

function isGlobalUndefined(scope) {
  const binding = scope.set.get('undefined');
  if (binding) {
    return binding.defs.length === 0;
  }

  return !scope.upper || isGlobalUndefined(scope.upper);
}

function isNilOperand(node, sourceCode) {
  if (node.type === 'Literal') {
    return node.value === null;
  }

  return node.type === 'Identifier' && node.name === 'undefined'
    && isGlobalUndefined(sourceCode.getScope(node));
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      preferIsNil: 'Use isNil(value) to check for null or undefined.',
      preferNegatedIsNil: 'Use !isNil(value) to check that a value is present.',
    },
  },

  create(context) {
    const { sourceCode } = context;

    return {
      BinaryExpression(node) {
        const messageId = comparisonMessages[node.operator];
        if (!messageId) {
          return;
        }

        if (isNilOperand(node.left, sourceCode) || isNilOperand(node.right, sourceCode)) {
          context.report({ node, messageId });
        }
      },
    };
  },
};
