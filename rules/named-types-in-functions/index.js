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

const nullishTypes = new Set(['TSNullKeyword', 'TSUndefinedKeyword']);

const utilityTypes = new Set([
  'Awaited',
  'ConstructorParameters',
  'Exclude',
  'Extract',
  'InstanceType',
  'NoInfer',
  'NonNullable',
  'Omit',
  'OmitThisParameter',
  'Parameters',
  'Partial',
  'Pick',
  'Readonly',
  'Record',
  'Required',
  'ReturnType',
  'ThisParameterType',
  'ThisType',
]);

function isInsideFunction(node) {
  const { parent } = node;
  if (!parent || typeBoundaries.has(parent.type)) {
    return false;
  }

  return functionNodes.has(parent.type) || isInsideFunction(parent);
}

function isNamedGenericType(node) {
  if (!node.typeArguments) {
    return true;
  }

  if (node.typeName.type === 'Identifier' && utilityTypes.has(node.typeName.name)) {
    return false;
  }

  return node.typeArguments.params.every(isSimpleType);
}

function isNullableSimpleType(node) {
  const nonNullish = node.types.filter(member => !nullishTypes.has(member.type));
  return nonNullish.length <= 1 && nonNullish.every(member => member.type !== 'TSUnionType' && isSimpleType(member));
}

function isSimpleType(node) {
  if (simpleTypes.has(node.type)) {
    return true;
  }

  if (node.type === 'TSUnionType') {
    return isNullableSimpleType(node);
  }

  if (node.type === 'TSArrayType') {
    return isSimpleType(node.elementType);
  }

  if (node.type === 'TSTypeOperator') {
    return node.operator === 'readonly' && node.typeAnnotation.type === 'TSArrayType' && isSimpleType(node.typeAnnotation);
  }

  if (node.type === 'TSTypeReference') {
    return isNamedGenericType(node);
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
