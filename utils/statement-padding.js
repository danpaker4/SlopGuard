const lineBreak = /\r\n|[\n\r\u2028\u2029]/u;
const nextLineDirective = /\b(?:eslint|oxlint)-disable-next-line\b|@ts-(?:ignore|expect-error)\b/u;
const sameLineDirective = /\b(?:eslint|oxlint)-disable-line\b/u;

function hasDirectiveOnLine(sourceCode, lineIndex, directive) {
  const line = sourceCode.lines[lineIndex];
  return directive.test(line) || (line.includes('*/') && sourceCode.getAllComments().some(comment => (
    comment.type === 'Block' && comment.loc.end.line === lineIndex + 1 && directive.test(comment.value)
  )));
}

function insertBlankLine(fixer, sourceCode, tokens, statement) {
  const firstLineBreakIndex = tokens.findIndex((token, index) => (
    index > 0 && token.loc.start.line > tokens[index - 1].loc.end.line
  ));
  const previous = tokens[firstLineBreakIndex === -1 ? 0 : firstLineBreakIndex - 1];
  const next = firstLineBreakIndex === -1 ? statement : tokens[firstLineBreakIndex];
  const { text, lines } = sourceCode;
  const lineIndex = previous.loc.end.line - 1;
  const start = previous.range[1];
  const end = next.range[0];

  if (hasDirectiveOnLine(sourceCode, lineIndex, nextLineDirective)) {
    return null;
  }

  if (firstLineBreakIndex !== -1) {
    const existingBreak = text.slice(start, end).match(lineBreak);
    if (!existingBreak) {
      return null;
    }

    const position = start + existingBreak.index;
    return fixer.insertTextBeforeRange([position, position], existingBreak[0]);
  }

  const { parent } = statement;
  if (
    tokens.length > 2 || (parent.type !== 'Program' && parent.loc.start.line === statement.loc.start.line) ||
    hasDirectiveOnLine(sourceCode, lineIndex, sameLineDirective) ||
    (lineIndex > 0 && hasDirectiveOnLine(sourceCode, lineIndex - 1, nextLineDirective))
  ) {
    return null;
  }

  const siblings = parent.type === 'SwitchCase' ? parent.consequent : parent.body;
  const previousStatement = siblings[siblings.indexOf(statement) - 1];
  const previousStatementLine = lines[previousStatement.loc.start.line - 1];
  const indent = previousStatementLine.match(/^[\t ]*/u)[0];
  const newline = text.match(lineBreak)?.[0] ?? '\n';
  return fixer.replaceTextRange([start, end], newline + newline + indent);
}

export function reportMissingBlankLineBefore(context, statement, messageId, node = statement) {
  const { sourceCode } = context;
  const tokens = [sourceCode.getTokenBefore(statement), ...sourceCode.getCommentsBefore(statement), statement];
  const hasBlankLine = tokens.some((token, index) => (
    index > 0 && token.loc.start.line - tokens[index - 1].loc.end.line > 1
  ));
  if (hasBlankLine) {
    return;
  }

  context.report({
    node,
    messageId,
    fix(fixer) {
      return insertBlankLine(fixer, sourceCode, tokens, statement);
    },
  });
}
