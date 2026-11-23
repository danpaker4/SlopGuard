import { isComparisonOperator } from '../../utils/comparisons.js';
import { getEnclosingFunction, unwrapTypeScriptExpression } from '../../utils/declarations.js';
import { getUtilityComparisonMessage } from '../../utils/utility-comparisons.js';

function isNamedFunction(node) {
  if (node.id?.type === 'Identifier') {
    return true;
  }

  const parent = node.parent;

  if (parent?.expression === node && unwrapTypeScriptExpression(parent) !== parent) {
    return isNamedFunction(parent);
  }

  if (parent?.type === 'VariableDeclarator') {
    return parent.init === node && parent.id.type === 'Identifier';
  }

  return (parent?.type === 'MethodDefinition' || parent?.type === 'PropertyDefinition' || parent?.type === 'Property')
    && parent.value === node && parent.kind !== 'constructor';
}

function isPredicateExpressionParent(node, parent) {
  return (parent.expression === node && unwrapTypeScriptExpression(parent) !== parent)
    || (parent.type === 'UnaryExpression' && parent.operator === '!')
    || (parent.type === 'LogicalExpression' && parent.operator !== '??')
    || (parent.type === 'ConditionalExpression' && parent.test !== node);
}

function isInsideNamedPredicate(comparison, sourceCode) {
  const fn = getEnclosingFunction(comparison, sourceCode);

  if (!fn || fn.async || fn.generator || !isNamedFunction(fn)) {
    return false;
  }

  const returnType = fn.returnType?.typeAnnotation.type;

  if (returnType === 'TSBooleanKeyword' || returnType === 'TSTypePredicate') {
    return true;
  }

  const result = getPredicateExpression(comparison);

  return fn.body === result || (result.parent.type === 'ReturnStatement' && result.parent.argument === result);
}

function getPredicateExpression(node) {
  if (node.parent && isPredicateExpressionParent(node, node.parent)) {
    return getPredicateExpression(node.parent);
  }

  return node;
}

export default {
  meta: {
    type: 'suggestion',
    schema: [{
      type: 'object',
      properties: { ignoreUtilityChecks: { type: 'boolean' } },
      additionalProperties: false,
    }],
    messages: {
      preferNamedPredicate: 'Move this comparison into a named predicate or use an existing utility.',
    },
  },

  create(context) {
    const { ignoreUtilityChecks = false } = context.options[0] ?? {};

    return {
      BinaryExpression(node) {
        if (!isComparisonOperator(node.operator) || isInsideNamedPredicate(node, context.sourceCode)) {
          return;
        }

        if (ignoreUtilityChecks && getUtilityComparisonMessage(node, context.sourceCode)) {
          return;
        }

        context.report({ node, messageId: 'preferNamedPredicate' });
      },
    };
  },
};
