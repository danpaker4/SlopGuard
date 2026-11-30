const lineBreak = /[\r\n\u2028\u2029]/u;

const isTypeOnly = (node) => node.importKind === 'type';

const hasAttributes = (node) => (node.attributes ?? node.assertions ?? []).length > 0;

const findDefault = (node) => node.specifiers.find(({ type }) => type === 'ImportDefaultSpecifier');

const canMerge = (sourceCode, first, duplicate) => {
  const declarations = [first, duplicate];
  if (declarations.some((node) => hasAttributes(node) || sourceCode.getCommentsInside(node).length > 0)) return false;
  if (declarations.some((node) => node.specifiers.some(({ type }) => type === 'ImportNamespaceSpecifier'))) return false;

  if (declarations.some((node) => isTypeOnly(node) && findDefault(node))) return false;

  const firstDefault = findDefault(first);
  const duplicateDefault = findDefault(duplicate);

  return !firstDefault || !duplicateDefault || firstDefault.local.name === duplicateDefault.local.name;
};

const namedSpecifiers = (sourceCode, node, bothTypeOnly) => node.specifiers
  .filter(({ type }) => type === 'ImportSpecifier')
  .map((specifier) => {
    const typeOnly = isTypeOnly(node) || specifier.importKind === 'type';
    const text = sourceCode.getText(specifier);

    return { local: specifier.local.name, typeOnly, text: isTypeOnly(node) && !bothTypeOnly ? `type ${text}` : text };
  });

const uniqueNamedTexts = (specifiers) => {
  const byLocal = specifiers.reduce((unique, specifier) => {
    const existing = unique.get(specifier.local);

    return !existing || (existing.typeOnly && !specifier.typeOnly) ? unique.set(specifier.local, specifier) : unique;
  }, new Map());

  return [...byLocal.values()].map(({ text }) => text);
};

const mergedImportText = (sourceCode, first, duplicate) => {
  const bothTypeOnly = isTypeOnly(first) && isTypeOnly(duplicate);
  const defaultSpecifier = findDefault(first) ?? findDefault(duplicate);
  const named = uniqueNamedTexts([
    ...namedSpecifiers(sourceCode, first, bothTypeOnly),
    ...namedSpecifiers(sourceCode, duplicate, bothTypeOnly),
  ]);
  const clauses = [
    ...(defaultSpecifier ? [defaultSpecifier.local.name] : []),
    ...(named.length > 0 ? [`{ ${named.join(', ')} }`] : []),
  ];
  const semicolon = sourceCode.getLastToken(first).value === ';' ? ';' : '';
  const source = sourceCode.getText(first.source);

  if (clauses.length === 0) return `import ${source}${semicolon}`;

  return `import ${bothTypeOnly ? 'type ' : ''}${clauses.join(', ')} from ${source}${semicolon}`;
};

const removalRange = (text, node) => {
  const lineStart = text.lastIndexOf('\n', node.range[0] - 1) + 1;
  const lineEndMatch = /\r?\n|$/u.exec(text.slice(node.range[1]));
  const lineEnd = node.range[1] + lineEndMatch.index;
  const ownsLine = text.slice(lineStart, node.range[0]).trim() === '' && text.slice(node.range[1], lineEnd).trim() === '';

  return ownsLine ? [lineStart, lineEnd + lineEndMatch[0].length] : node.range;
};

export default {
  meta: {
    type: 'suggestion',
    fixable: 'code',
    schema: [],
    messages: {
      duplicateImport: "Combine imports from '{{source}}' into one declaration on a single line.",
      multilineImport: 'Keep import declarations on a single line.',
    },
  },

  create(context) {
    const firstImportBySource = new Map();
    const { sourceCode } = context;

    return {
      ImportDeclaration(node) {
        const source = node.source.value;
        const first = firstImportBySource.get(source);
        if (first) {
          context.report({
            node,
            messageId: 'duplicateImport',
            data: { source },
            fix(fixer) {
              if (!canMerge(sourceCode, first, node)) return null;

              const merged = mergedImportText(sourceCode, first, node);
              if (lineBreak.test(merged)) return null;

              return [
                fixer.replaceText(first, merged),
                fixer.removeRange(removalRange(sourceCode.text, node)),
              ];
            },
          });

          return;
        }

        firstImportBySource.set(source, node);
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
