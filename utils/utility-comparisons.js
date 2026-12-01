import { getEqualityNegation } from './comparisons.js';
import { unwrapTypeScriptExpression } from './declarations.js';

function isGlobalUndefined(scope) {
  const binding = scope.set.get('undefined');

  if (binding) {
    return binding.defs.length === 0;
  }

  return !scope.upper || isGlobalUndefined(scope.upper);
}

function getNullishOperandKind(node, sourceCode) {
  if (node.type === 'Literal' && node.value === null) {
    return 'null';
  }

  if (node.type === 'Identifier' && node.name === 'undefined' && isGlobalUndefined(sourceCode.getScope(node))) {
    return 'undefined';
  }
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

  const left = unwrapTypeScriptExpression(node.left);
  const right = unwrapTypeScriptExpression(node.right);
  const nullishOperand = getNullishOperandKind(left, sourceCode) ?? getNullishOperandKind(right, sourceCode);

  if (nullishOperand && (node.operator === '==' || node.operator === '!=')) {
    return negated ? 'preferNegatedIsNil' : 'preferIsNil';
  }

  if (nullishOperand === 'null') {
    return negated ? 'preferNegatedIsNull' : 'preferIsNull';
  }

  if (nullishOperand === 'undefined') {
    return negated ? 'preferNegatedIsUndefined' : 'preferIsUndefined';
  }

  if ((isLength(left) && isZero(right)) || (isZero(left) && isLength(right))) {
    return negated ? 'preferNegatedIsEmpty' : 'preferIsEmpty';
  }
}
