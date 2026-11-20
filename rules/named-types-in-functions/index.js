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

function isSimpleType(node) {
  return simpleTypes.has(node.type) || (node.type === 'TSTypeReference' && !node.typeArguments);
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
