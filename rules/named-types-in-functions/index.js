const functionNodes = new Set([
  'ArrowFunctionExpression',
  'FunctionDeclaration',
  'FunctionExpression',
  'TSDeclareFunction',
  'TSEmptyBodyFunctionExpression',
]);

const typeBoundaries = new Set([
  'TSConstructorType',
  'TSFunctionType',
  'TSInterfaceDeclaration',
  'TSTypeAliasDeclaration',
  'TSTypeAnnotation',
  'TSTypeLiteral',
]);

const simpleTypes = new Set([
  'TSAnyKeyword',
  'TSBigIntKeyword',
  'TSBooleanKeyword',
  'TSLiteralType',
  'TSNeverKeyword',
  'TSNullKeyword',
  'TSNumberKeyword',
  'TSObjectKeyword',
  'TSStringKeyword',
  'TSSymbolKeyword',
  'TSThisType',
  'TSUndefinedKeyword',
  'TSUnknownKeyword',
  'TSVoidKeyword',
]);

function isInsideFunction(node) {
  const { parent } = node;
  if (!parent || typeBoundaries.has(parent.type)) {
    return false;
  }

  return functionNodes.has(parent.type) || isInsideFunction(parent);
}

function isPromiseType(node) {
  return (
    node.type === 'TSTypeReference' &&
    node.typeName.type === 'Identifier' &&
    node.typeName.name === 'Promise' &&
    node.typeArguments?.params.length === 1 &&
    isSimpleType(node.typeArguments.params[0])
  );
}

function isSimpleType(node) {
  if (simpleTypes.has(node.type)) {
    return true;
  }

  if (node.type === 'TSArrayType') {
    return isSimpleType(node.elementType);
  }

  if (node.type === 'TSTypeOperator') {
    return node.operator === 'readonly' && node.typeAnnotation.type === 'TSArrayType' && isSimpleType(node.typeAnnotation);
  }

  if (node.type === 'TSTypeReference') {
    return !node.typeArguments || isPromiseType(node);
  }

  return false;
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      inlineType: 'Move this inline type into a named type and reference it here.',
    },
  },

  create(context) {
    function checkType(node) {
      if (node && !isSimpleType(node)) {
        context.report({ node, messageId: 'inlineType' });
      }
    }

    return {
      TSTypeAnnotation(node) {
        if (!isInsideFunction(node)) {
          return;
        }

        const { typeAnnotation } = node;
        if (typeAnnotation.type === 'TSTypePredicate') {
          checkType(typeAnnotation.typeAnnotation?.typeAnnotation);
        } else {
          checkType(typeAnnotation);
        }
      },
      TSTypeParameter(node) {
        if (node.parent.type === 'TSTypeParameterDeclaration' && functionNodes.has(node.parent.parent.type)) {
          checkType(node.constraint);
          checkType(node.default);
        }
      },
    };
  },
};
