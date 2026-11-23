const typeScriptWrappers = new Set([
  'TSAsExpression',
  'TSInstantiationExpression',
  'TSNonNullExpression',
  'TSSatisfiesExpression',
  'TSTypeAssertion',
]);
const functionTypes = new Set(['ArrowFunctionExpression', 'FunctionDeclaration', 'FunctionExpression']);

export function getEnclosingFunction(node, sourceCode) {
  return sourceCode.getAncestors(node).findLast((ancestor) => functionTypes.has(ancestor.type));
}

export function unwrapTypeScriptExpression(expression) {
  while (typeScriptWrappers.has(expression?.type)) {
    expression = expression.expression;
  }

  return expression;
}

export function getFileLevelConst(node) {
  if (node.kind !== 'const') {
    return undefined;
  }

  const declaration = node.parent.type === 'ExportNamedDeclaration' ? node.parent : node;
  return declaration.parent.type === 'Program' ? declaration : undefined;
}
