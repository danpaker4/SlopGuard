export function hasBlankLineBefore(node, sourceCode) {
  const precedingTokens = [sourceCode.getTokenBefore(node), ...sourceCode.getCommentsBefore(node)];

  return precedingTokens.some((token, index) => {
    const nextToken = precedingTokens[index + 1] ?? node;
    return nextToken.loc.start.line - token.loc.end.line > 1;
  });
}
