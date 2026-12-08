import { getEqualityNegation } from './comparisons.js';
import { unwrapTypeScriptExpression } from './declarations.js';

const typeofMessages = new Map([
  ['string', ['preferIsString', 'preferNegatedIsString']],
  ['number', ['preferIsNumber', 'preferNegatedIsNumber']],
  ['boolean', ['preferIsBoolean', 'preferNegatedIsBoolean']],
  ['symbol', ['preferIsSymbol', 'preferNegatedIsSymbol']],
  ['function', ['preferIsFunction', 'preferNegatedIsFunction']],
]);

const instanceofMessages = new Map([
  ['Error', 'preferIsError'],
  ['Date', 'preferIsDate'],
  ['RegExp', 'preferIsRegExp'],
  ['Map', 'preferIsMap'],
  ['Set', 'preferIsSet'],
  ['WeakMap', 'preferIsWeakMap'],
  ['WeakSet', 'preferIsWeakSet'],
]);

function isGlobalIdentifier(scope, name) {
  const binding = scope.set.get(name);

  if (binding) {
    return binding.defs.length === 0;
  }

  return !scope.upper || isGlobalIdentifier(scope.upper, name);
}

function getNullishOperandKind(node, sourceCode) {
  if (node.type === 'Literal' && node.value === null) {
    return 'null';
  }

  if (node.type === 'Identifier' && node.name === 'undefined' && isGlobalIdentifier(sourceCode.getScope(node), 'undefined')) {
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

function getStaticString(node) {
  if (node.type === 'Literal' && typeof node.value === 'string') {
    return node.value;
  }

  if (node.type === 'TemplateLiteral' && node.expressions.length === 0) {
    return node.quasis[0].value.cooked;
  }

  return undefined;
}

function getTypeofComparisonKind(left, right) {
  if (left.type === 'UnaryExpression' && left.operator === 'typeof') {
    return getStaticString(right);
  }

  if (right.type === 'UnaryExpression' && right.operator === 'typeof') {
    return getStaticString(left);
  }

  return undefined;
}

export function getUtilityComparisonMessage(node, sourceCode) {
  if (node.operator === 'in' && node.left.type !== 'PrivateIdentifier') {
    return 'preferHasIn';
  }

  if (node.operator === 'instanceof') {
    const right = unwrapTypeScriptExpression(node.right);

    if (
      right.type === 'Identifier' &&
      instanceofMessages.has(right.name) &&
      isGlobalIdentifier(sourceCode.getScope(right), right.name)
    ) {
      return instanceofMessages.get(right.name);
    }

    return undefined;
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

  const typeofKind = getTypeofComparisonKind(left, right);
  const typeofMessagePair = typeofKind ? typeofMessages.get(typeofKind) : undefined;

  if (typeofMessagePair) {
    return negated ? typeofMessagePair[1] : typeofMessagePair[0];
  }
}
