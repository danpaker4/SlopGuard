export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      duplicateImport: "Combine imports from '{{source}}' into one declaration on a single line.",
      multilineImport: 'Keep import declarations on a single line.',
    },
  },

  create(context) {
    const seenSources = new Set();

    return {
      ImportDeclaration(node) {
        const source = node.source.value;
        if (seenSources.has(source)) {
          context.report({ node, messageId: 'duplicateImport', data: { source } });
          return;
        }

        seenSources.add(source);
        if (node.loc.start.line !== node.loc.end.line) {
          context.report({ node, messageId: 'multilineImport' });
        }
      },
    };
  },
};
