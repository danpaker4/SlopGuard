const lineBreak = /\r\n|[\n\r\u2028\u2029]/u;
const nextLineDirective = /\b(?:eslint|oxlint)-disable-next-line\b|@ts-(?:ignore|expect-error)\b/u;
const sameLineDirective = /\b(?:eslint|oxlint)-disable-line\b/u;
const coverageIgnoreDirective = /\/\* node:coverage ignore next (?:(\d+) )?\*\//gu;
const coverageIgnoreRanges = new WeakMap();

function isInsideCoverageIgnoreRange(sourceCode, position) {
  const { ast, text } = sourceCode;
  let ranges = coverageIgnoreRanges.get(ast);

  if (!ranges) {
    ranges = [];

    for (const match of text.matchAll(coverageIgnoreDirective)) {
      const count = Number(match[1] ?? 1);

      if (count === 0) {
        continue;
      }

      const start = text.lastIndexOf('\n', match.index) + 1;
      let lineEnd = text.indexOf('\n', match.index);

      for (let ignored = 0; ignored < count && lineEnd !== -1; ignored++) {
        lineEnd = text.indexOf('\n', lineEnd + 1);
      }

      const end = lineEnd === -1 ? text.length : lineEnd - Number(text[lineEnd - 1] === '\r');

      ranges.push({ start, end });
    }

    coverageIgnoreRanges.set(ast, ranges);
  }

  return ranges.some(({ start, end }) => start <= position && position < end);
}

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

    if (existingBreak[0].endsWith('\n') && isInsideCoverageIgnoreRange(sourceCode, position)) {
      return null;
    }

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

  const newline = text.match(lineBreak)?.[0] ?? '\n';

  if (newline.endsWith('\n') && isInsideCoverageIgnoreRange(sourceCode, start)) {
    return null;
  }

  const siblings = withoutEmptyStatements(parent.type === 'SwitchCase' ? parent.consequent : parent.body);
  const previousStatement = siblings[siblings.indexOf(statement) - 1];
  const previousStatementLine = lines[previousStatement.loc.start.line - 1];
  const indent = previousStatementLine.match(/^[\t ]*/u)[0];
  return fixer.replaceTextRange([start, end], newline + newline + indent);
}

export function withoutEmptyStatements(statements) {
  return statements.filter(statement => statement.type !== 'EmptyStatement');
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
