export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      unexpectedFor: 'Prefer forEach when it preserves the behavior of this loop.',
    },
  },

  create(context) {
    return {
      ':matches(ForStatement, ForInStatement, ForOfStatement)'(node) {
        context.report({ node, messageId: 'unexpectedFor' });
      },
    };
  },
};
