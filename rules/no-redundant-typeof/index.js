const equalityOperators = new Set(['==', '===', '!=', '!==']);
const typeofResults = new Set(['bigint', 'boolean', 'function', 'number', 'object', 'string', 'symbol', 'undefined']);

function getLiteralTypeofResult(node) {
  switch (node.type) {
    case 'Literal':
      return node.bigint === undefined ? typeof node.value : 'bigint';
    case 'TemplateLiteral':
      return 'string';
    case 'ArrayExpression':
    case 'ObjectExpression':
      return 'object';
    case 'ArrowFunctionExpression':
    case 'ClassExpression':
    case 'FunctionExpression':
      return 'function';
    default:
      return undefined;
  }
}

function getComparisonTarget(node) {
  const { parent } = node;
  if (parent.type !== 'BinaryExpression' || !equalityOperators.has(parent.operator)) {
    return undefined;
  }

  const other = parent.left === node ? parent.right : parent.left;
  return other.type === 'Literal' && typeofResults.has(other.value) ? other.value : undefined;
}

function hasKnownBinding(node, target, sourceCode) {
  const reference = sourceCode.getScope(node).references.find(({ identifier }) => identifier === node);
  return reference?.resolved?.defs.some(({ node: declaration }) => (
    target !== 'undefined' || (!declaration.declare && !declaration.parent?.declare)
  ));
}

function createTypedTypeofResolver(sourceCode) {
  const services = sourceCode.parserServices;
  const options = services?.program?.getCompilerOptions();
  if (!(options?.strictNullChecks ?? options?.strict)) {
    return () => [];
  }

  const checker = services.program.getTypeChecker();
  const primitiveResults = new Map([
    [checker.getBigIntType().flags, 'bigint'],
    [checker.getBooleanType().flags, 'boolean'],
    [checker.getNullType().flags, 'object'],
    [checker.getNumberType().flags, 'number'],
    [checker.getStringType().flags, 'string'],
    [checker.getESSymbolType().flags, 'symbol'],
    [checker.getUndefinedType().flags, 'undefined'],
  ]);

  function getResult(type) {
    if (type.getCallSignatures().length || type.getConstructSignatures().length) {
      return 'function';
    }

    return primitiveResults.get(checker.getBaseTypeOfLiteralType(type).flags);
  }

  return (node, target) => {
    const expression = node.type === 'ChainExpression' ? node.expression : node;
    if (
      expression.type === 'MemberExpression' && !options.noUncheckedIndexedAccess &&
      (expression.computed || !services.getTypeAtLocation(expression.object).getProperty(expression.property.name))
    ) {
      return [];
    }

    if (expression.type === 'Identifier' && !hasKnownBinding(expression, target, sourceCode)) {
      return [];
    }

    const type = services.getTypeAtLocation(node);
    return (type.isUnion() ? type.types : [type]).map(getResult);
  };
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      constantComparison: 'This typeof comparison is always {{result}}.',
      typeofNull: "The typeof null expression always returns 'object'.",
    },
  },
  create(context) {
    const getTypedResults = createTypedTypeofResolver(context.sourceCode);

    return {
      UnaryExpression(node) {
        if (node.operator !== 'typeof') {
          return;
        }

        const target = getComparisonTarget(node);
        if (target === undefined) {
          if (node.argument.type === 'Literal' && node.argument.raw === 'null') {
            context.report({ node, messageId: 'typeofNull' });
          }
          return;
        }

        const literalResult = getLiteralTypeofResult(node.argument);
        const results = literalResult === undefined ? getTypedResults(node.argument, target) : [literalResult];
        if (results.length === 0 || results.includes(undefined)) {
          return;
        }

        const canMatch = results.includes(target);
        if (canMatch && results.some((result) => result !== target)) {
          return;
        }

        const isEquality = node.parent.operator === '===' || node.parent.operator === '==';
        context.report({
          node: node.parent,
          messageId: 'constantComparison',
          data: { result: String(canMatch === isEquality) },
        });
      },
    };
  },
};
