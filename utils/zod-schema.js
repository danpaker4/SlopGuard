import { unwrapTypeScriptExpression } from './declarations.js';

const zodPackages = /^(?:zod(?:\/(?:v3|v4|mini|v4\/mini))?|@zod\/mini)$/u;
const namespaces = new Set(['*', 'default', 'z', 'coerce', 'iso']);

const factories = new Set([
  'any', 'array', 'base64', 'base64url', 'bigint', 'boolean', 'catch', 'cidrv4', 'cidrv6',
  'codec', 'cuid', 'cuid2', 'custom', 'date', 'datetime', 'default', 'discriminatedUnion',
  'duration', 'e164', 'email', 'emoji', 'enum', 'file', 'float32', 'float64', 'function',
  'guid', 'hash', 'hex', 'hostname', 'httpUrl', 'instanceof', 'int', 'int32', 'int64',
  'intersection', 'ipv4', 'ipv6', 'json', 'jwt', 'keyof', 'lazy', 'literal', 'looseObject',
  'looseRecord', 'mac', 'map', 'nanoid', 'nativeEnum', 'never', 'nonoptional', 'null',
  'nullable', 'nullish', 'number', 'object', 'optional', 'partialRecord', 'pipe', 'prefault',
  'preprocess', 'promise', 'readonly', 'record', 'set', 'strictObject', 'string', 'stringbool',
  'success', 'symbol', 'templateLiteral', 'time', 'transform', 'tuple', 'uint32', 'uint64',
  'ulid', 'undefined', 'union', 'unknown', 'url', 'uuid', 'uuidv4', 'uuidv6', 'uuidv7', 'void',
  'xor',
]);

const builders = new Set([
  'and', 'args', 'array', 'brand', 'catch', 'catchall', 'check', 'clone', 'datetime',
  'deepPartial', 'default', 'describe', 'duration', 'email', 'endsWith', 'extend', 'extract',
  'exclude', 'finite', 'gt', 'gte', 'includes', 'int', 'ip', 'keyof', 'length', 'lt', 'lte',
  'max', 'merge', 'min', 'multipleOf', 'negative', 'nonempty', 'nonnegative', 'nonoptional',
  'nonpositive', 'normalize', 'nullable', 'nullish', 'omit', 'optional', 'or', 'overwrite',
  'partial', 'passthrough', 'pick', 'pipe', 'positive', 'prefault', 'readonly', 'refine',
  'regex', 'register', 'required', 'rest', 'returns', 'safe', 'safeExtend', 'startsWith',
  'strict', 'strip', 'superRefine', 'time', 'toLowerCase', 'toUpperCase', 'transform', 'trim',
  'unwrap', 'url', 'uuid',
]);

function getDefinition(identifier, sourceCode) {
  for (let scope = sourceCode.getScope(identifier); scope; scope = scope.upper) {
    const variable = scope.set.get(identifier.name);
    if (variable) {
      return variable.defs.length === 1 ? variable.defs[0] : undefined;
    }
  }
}

function getZodImportName(identifier, sourceCode) {
  const definition = getDefinition(identifier, sourceCode);
  if (definition?.type !== 'ImportBinding') {
    return undefined;
  }

  const specifier = definition.node;
  const declaration = specifier.parent;
  if (declaration.importKind === 'type' || specifier.importKind === 'type' || !zodPackages.test(declaration.source.value)) {
    return undefined;
  }

  if (specifier.type === 'ImportSpecifier') {
    return specifier.imported.name ?? specifier.imported.value;
  }

  return specifier.type === 'ImportDefaultSpecifier' ? 'default' : '*';
}

function getMemberName(member) {
  return member.computed ? member.property.value : member.property.name;
}

function isZodNamespace(expression, sourceCode) {
  const value = unwrapTypeScriptExpression(expression);
  if (value.type === 'Identifier') {
    return namespaces.has(getZodImportName(value, sourceCode));
  }

  return value.type === 'MemberExpression' && namespaces.has(getMemberName(value)) && isZodNamespace(value.object, sourceCode);
}

export function isZodSchema(expression, sourceCode, seen = new Set()) {
  const value = unwrapTypeScriptExpression(expression);
  if (value?.type === 'Identifier') {
    const definition = getDefinition(value, sourceCode);
    const declarator = definition?.node;
    if (definition?.type !== 'Variable' || declarator.parent.kind !== 'const' ||
        declarator.id.type !== 'Identifier' || seen.has(declarator)) {
      return false;
    }

    seen.add(declarator);
    return isZodSchema(declarator.init, sourceCode, seen);
  }

  if (value?.type !== 'CallExpression') {
    return false;
  }

  const callee = unwrapTypeScriptExpression(value.callee);
  if (callee.type === 'Identifier') {
    return factories.has(getZodImportName(callee, sourceCode));
  }

  if (callee.type !== 'MemberExpression') {
    return false;
  }

  const method = getMemberName(callee);
  return (factories.has(method) && isZodNamespace(callee.object, sourceCode)) ||
    ((builders.has(method) || (method === 'meta' && value.arguments.length > 0)) &&
      isZodSchema(callee.object, sourceCode, seen));
}
