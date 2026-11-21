import { someUnionMember } from '../../utils/type-nodes.js';

function isUnsafeValueType(node) {
  return node.type === 'TSAnyKeyword' || node.type === 'TSObjectKeyword' || (
    node.type === 'TSTypeLiteral' && node.members.length === 0
  );
}

function isUnshadowedIdentifier(node, name, sourceCode) {
  if (node.type !== 'Identifier' || node.name !== name) {
    return false;
  }

  const { references } = sourceCode.getScope(node);
  const reference = references.find(({ identifier }) => identifier === node);
  return !reference?.resolved?.defs.length;
}

function isRecordType(name, sourceCode) {
  if (name.type === 'TSQualifiedName') {
    return name.right.name === 'Record' && isUnshadowedIdentifier(name.left, 'globalThis', sourceCode);
  }

  return isUnshadowedIdentifier(name, 'Record', sourceCode);
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      unsafeValueType: "Use a concrete dictionary value type, or use 'unknown' and validate values before using them.",
    },
  },

  create(context) {
    function report(node) {
      context.report({ node, messageId: 'unsafeValueType' });
    }

    function checkValueType(node) {
      if (someUnionMember(node, isUnsafeValueType)) {
        report(node);
      }
    }

    function checkRecord(node) {
      const valueType = node.typeArguments?.params[1];
      if (someUnionMember(valueType, isUnsafeValueType) && isRecordType(node.typeName ?? node.expression, context.sourceCode)) {
        report(valueType);
      }
    }

    return {
      TSTypeReference: checkRecord,
      TSInterfaceHeritage: checkRecord,
      TSClassImplements: checkRecord,
      TSIndexSignature(node) {
        checkValueType(node.typeAnnotation?.typeAnnotation);
      },
      TSMappedType(node) {
        checkValueType(node.typeAnnotation);
      },
    };
  },
};
