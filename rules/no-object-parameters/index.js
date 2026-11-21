import { someUnionMember } from '../../utils/type-nodes.js';

function isParameter(node) {
  const { parent } = node;
  if (
    (parent.type === 'AssignmentPattern' && parent.left === node) ||
    (parent.type === 'TSParameterProperty' && parent.parameter === node) ||
    (parent.type === 'RestElement' && parent.argument === node)
  ) {
    return isParameter(parent);
  }

  return parent.params?.includes(node) ?? false;
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      objectParameter: "Use a named domain type for this parameter, or accept 'unknown' and validate it at the boundary.",
    },
  },

  create(context) {
    return {
      TSTypeAnnotation(node) {
        if (isParameter(node.parent) && someUnionMember(node.typeAnnotation, (type) => type.type === 'TSObjectKeyword')) {
          context.report({ node: node.typeAnnotation, messageId: 'objectParameter' });
        }
      },
    };
  },
};
