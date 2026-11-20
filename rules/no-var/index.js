export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      unexpectedVar: "Avoid 'var' declarations.",
    },
  },

  create(context) {
    return {
      VariableDeclaration(node) {
        if (node.kind === 'var') {
          context.report({ node, messageId: 'unexpectedVar' });
        }
      },
    };
  },
};
