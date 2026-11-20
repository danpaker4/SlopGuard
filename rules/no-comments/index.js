const lintDirective = /^(?:eslint|oxlint)-(?:disable(?:-next-line|-line)?|enable)(?:\s|$)/u;
const labeledExplanation = /^(?:WARNING|SAFETY|ATTENTION):\s*\S/u;

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      unexpectedComment: 'Avoid comments.',
    },
  },

  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (comment.type !== 'Line' && comment.type !== 'Block') {
            continue;
          }

          const commentText = comment.value.trimStart();
          const commentBody = comment.type === 'Block'
            ? commentText.replace(/^[ \t]*\*+/gmu, '').trimStart()
            : commentText;

          if (!lintDirective.test(commentText) && !labeledExplanation.test(commentBody)) {
            context.report({ loc: comment.loc, messageId: 'unexpectedComment' });
          }
        }
      },
    };
  },
};
