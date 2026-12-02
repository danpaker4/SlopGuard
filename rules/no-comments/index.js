const lintDirective = /^(?:eslint|oxlint)-(?:disable(?:-next-line|-line)?|enable)(?:\s|$)/u;
const typeScriptDirective = /^@ts-expect-error(?![\w-])/u;
const tripleSlashReference = /^\/\s*<reference(?:\s+[\w-]+\s*=\s*(?:"[^"]*"|'[^']*'))*\s+(?:path|types|lib|no-default-lib)\s*=\s*(?:"[^"]*"|'[^']*')(?:\s+[\w-]+\s*=\s*(?:"[^"]*"|'[^']*'))*\s*\/>\s*$/u;
const nodeCoverageIgnore = /^ node:coverage ignore next (?:\d+ )?$/u;
const labeledExplanation = /^(?:WARNING|SAFETY|ATTENTION):\s*\S/u;
const deprecatedTag = /^@deprecated(?:\s|$)/u;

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

          if (
            lintDirective.test(commentText) ||
            typeScriptDirective.test(commentBody) ||
            labeledExplanation.test(commentBody) ||
            (comment.type === 'Line' && tripleSlashReference.test(comment.value)) ||
            (comment.type === 'Block' && nodeCoverageIgnore.test(comment.value)) ||
            (comment.type === 'Block' && comment.value.startsWith('*') && deprecatedTag.test(commentBody))
          ) {
            continue;
          }

          context.report({ loc: comment.loc, messageId: 'unexpectedComment' });
        }
      },
    };
  },
};
