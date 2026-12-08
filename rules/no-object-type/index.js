const weakKeyTypes = new Set(['WeakMap', 'WeakRef', 'WeakSet']);

function isGlobalWeakKeyName(node) {
  if (!node) {
    return false;
  }

  if (node.type === 'Identifier') {
    return weakKeyTypes.has(node.name);
  }

  if (node.type === 'TSQualifiedName') {
    return node.left.type === 'Identifier' && node.left.name === 'globalThis' && weakKeyTypes.has(node.right.name);
  }

  if (node.type === 'MemberExpression' && !node.computed) {
    return node.object.type === 'Identifier' && node.object.name === 'globalThis' && node.property.type === 'Identifier' && weakKeyTypes.has(node.property.name);
  }

  return false;
}

function isWeakCollectionKey(node) {
  const typeArgs = node.parent;

  if (typeArgs?.type !== 'TSTypeParameterInstantiation' || typeArgs.params[0] !== node) {
    return false;
  }

  const owner = typeArgs.parent;

  if (owner?.type === 'TSTypeReference') {
    return isGlobalWeakKeyName(owner.typeName);
  }

  if (owner?.type === 'NewExpression') {
    return isGlobalWeakKeyName(owner.callee);
  }

  return false;
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      objectType: "Avoid the 'object' type. Use a named domain type, or use 'unknown' and validate it at the boundary.",
    },
  },

  create(context) {
    return {
      TSObjectKeyword(node) {
        if (!isWeakCollectionKey(node)) {
          context.report({ node, messageId: 'objectType' });
        }
      },
    };
  },
};
