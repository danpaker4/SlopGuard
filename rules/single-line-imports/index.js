const lineBreak = /[\r\n\u2028\u2029]/u;

export default {
  meta: {
    type: 'suggestion',
    fixable: 'whitespace',
    schema: [],
    messages: {
      duplicateImport: "Combine imports from '{{source}}' into one declaration on a single line.",
      multilineImport: 'Keep import declarations on a single line.',
    },
  },

  create(context) {
    const seenSources = new Set();
    const { sourceCode } = context;

    return {
      ImportDeclaration(node) {
        const source = node.source.value;
        if (seenSources.has(source)) {
          context.report({ node, messageId: 'duplicateImport', data: { source } });
          return;
        }

        seenSources.add(source);
        if (node.loc.start.line !== node.loc.end.line) {
          context.report({
            node,
            messageId: 'multilineImport',
            fix(fixer) {
              if (sourceCode.getCommentsInside(node).length > 0) return null;

              const text = sourceCode.getTokens(node).map((token, index, tokens) => {
                const tokenText = sourceCode.getText(token);
                if (index === 0) return tokenText;

                const gap = sourceCode.text.slice(tokens[index - 1].range[1], token.range[0]);
                return (lineBreak.test(gap) ? ' ' : gap) + tokenText;
              }).join('');

              if (lineBreak.test(text)) return null;

              return fixer.replaceText(node, text);
            },
          });
        }
      },
    };
  },
};
