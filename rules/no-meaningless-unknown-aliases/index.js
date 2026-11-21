export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      meaninglessUnknownAlias: "Use 'unknown' directly at the input boundary and validate it as a named domain type.",
    },
  },

  create(context) {
    return {
      TSTypeAliasDeclaration(node) {
        if (node.typeAnnotation.type === 'TSUnknownKeyword') {
          context.report({ node: node.id, messageId: 'meaninglessUnknownAlias' });
        }
      },
    };
  },
};
