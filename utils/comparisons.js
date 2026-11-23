const equalityOperators = new Map([['==', false], ['===', false], ['!=', true], ['!==', true]]);
const orderingOperators = new Set(['<', '<=', '>', '>=']);

export function getEqualityNegation(operator) {
  return equalityOperators.get(operator);
}

export function isComparisonOperator(operator) {
  return equalityOperators.has(operator) || orderingOperators.has(operator);
}

export function getOtherEqualityOperand(node) {
  const { parent } = node;

  if (parent.type !== 'BinaryExpression' || !equalityOperators.has(parent.operator)) {
    return undefined;
  }

  return parent.left === node ? parent.right : parent.left;
}
