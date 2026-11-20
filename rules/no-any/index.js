export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      unexpectedAny: "Avoid the 'any' type.",
    },
  },

  create(context) {
    return {
      TSAnyKeyword(node) {
        context.report({ node, messageId: 'unexpectedAny' });
      },
    };
  },
};
