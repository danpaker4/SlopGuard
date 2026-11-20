export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      unexpectedLet: "Avoid 'let' declarations.",
    },
  },

  create(context) {
    return {
      VariableDeclaration(node) {
        if (node.kind === 'let') {
          context.report({ node, messageId: 'unexpectedLet' });
        }
      },
    };
  },
};
