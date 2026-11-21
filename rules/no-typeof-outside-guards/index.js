import { getOtherEqualityOperand } from '../../utils/comparisons.js';

function isExistenceCheck(node) {
  const other = getOtherEqualityOperand(node);
  return (other?.type === 'Literal' && other.value === 'undefined') || (
    other?.type === 'TemplateLiteral' && other.expressions.length === 0 && other.quasis[0].value.cooked === 'undefined'
  );
}

function hasNamedBinding(node) {
  const { parent } = node;
  switch (parent.type) {
    case 'VariableDeclarator':
      return parent.init === node && parent.id.type === 'Identifier';
    case 'MethodDefinition':
    case 'Property':
    case 'PropertyDefinition':
      return parent.value === node;
    case 'TSAsExpression':
    case 'TSSatisfiesExpression':
    case 'TSTypeAssertion':
      return hasNamedBinding(parent);
    default:
      return false;
  }
}

function isInsideNamedTypeGuard(node) {
  const { parent } = node;
  if (!parent) {
    return false;
  }

  return (
    node === parent.body &&
    parent.returnType?.typeAnnotation.type === 'TSTypePredicate' &&
    (parent.id?.type === 'Identifier' || hasNamedBinding(parent))
  ) || isInsideNamedTypeGuard(parent);
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      outsideGuard: 'Move this typeof check into a named type guard with an explicit type predicate.',
    },
  },

  create(context) {
    return {
      UnaryExpression(node) {
        if (node.operator === 'typeof' && !isExistenceCheck(node) && !isInsideNamedTypeGuard(node)) {
          context.report({ node, messageId: 'outsideGuard' });
        }
      },
    };
  },
};
