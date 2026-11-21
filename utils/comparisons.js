const equalityOperators = new Set(['==', '===', '!=', '!==']);

export function getOtherEqualityOperand(node) {
  const { parent } = node;
  if (parent.type !== 'BinaryExpression' || !equalityOperators.has(parent.operator)) {
    return undefined;
  }

  return parent.left === node ? parent.right : parent.left;
}
