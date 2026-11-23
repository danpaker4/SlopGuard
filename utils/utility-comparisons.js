import { getEqualityNegation } from './comparisons.js';
import { unwrapTypeScriptExpression } from './declarations.js';

function isGlobalUndefined(scope) {
  const binding = scope.set.get('undefined');

  if (binding) {
    return binding.defs.length === 0;
  }

  return !scope.upper || isGlobalUndefined(scope.upper);
}

function isNilOperand(node, sourceCode) {
  if (node.type === 'Literal') {
    return node.value === null;
  }

  return node.type === 'Identifier' && node.name === 'undefined'
    && isGlobalUndefined(sourceCode.getScope(node));
}

function isLength(node) {
  return node.type === 'MemberExpression' && !node.optional && (
    node.computed
      ? node.property.type === 'Literal' && node.property.value === 'length'
      : node.property.type === 'Identifier' && node.property.name === 'length'
  );
}

function isZero(node) {
  return node.type === 'Literal' && node.value === 0;
}

export function getUtilityComparisonMessage(node, sourceCode) {
  if (node.operator === 'in' && node.left.type !== 'PrivateIdentifier') {
    return 'preferHasIn';
  }

  const negated = getEqualityNegation(node.operator);

  if (negated === undefined) {
    return undefined;
  }

  if (isNilOperand(node.left, sourceCode) || isNilOperand(node.right, sourceCode)) {
    return negated ? 'preferNegatedIsNil' : 'preferIsNil';
  }

  const left = unwrapTypeScriptExpression(node.left);
  const right = unwrapTypeScriptExpression(node.right);

  if ((isLength(left) && isZero(right)) || (isZero(left) && isLength(right))) {
    return negated ? 'preferNegatedIsEmpty' : 'preferIsEmpty';
  }
}
