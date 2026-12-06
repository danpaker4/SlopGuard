import { unwrapTypeScriptExpression } from './declarations.js';

const zodPackages = /^(?:zod(?:\/(?:v3|v4|mini|v4\/mini))?|@zod\/mini)$/u;
const joiPackages = /^joi$/u;
const zodNamespaces = new Set(['*', 'default', 'z', 'coerce', 'iso']);
const joiNamespaces = new Set(['*', 'default']);

const zodFactories = new Set([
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

const zodBuilders = new Set([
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

const joiShortcuts = [
  'allow', 'custom', 'disallow', 'equal', 'exist', 'forbidden', 'invalid', 'not', 'only',
  'optional', 'options', 'preferences', 'prefs', 'required', 'strip', 'valid', 'when',
];

const joiFactories = new Set([
  ...joiShortcuts,
  'alt', 'alternatives', 'any', 'array', 'binary', 'bool', 'boolean', 'build', 'compile',
  'date', 'func', 'function', 'link', 'number', 'object', 'string', 'symbol',
]);

const joiBuilders = new Set([
  ...joiShortcuts,
  'alphanum', 'alter', 'and', 'append', 'arity', 'artifact', 'assert', 'base64', 'bind',
  'cache', 'case', 'cast', 'class', 'concat', 'conditional', 'creditCard', 'dataUri',
  'default', 'description', 'domain', 'email', 'empty', 'encoding', 'error', 'example',
  'external', 'extract', 'failover', 'falsy', 'fork', 'greater', 'guid', 'has', 'hex',
  'hostname', 'id', 'insensitive', 'instance', 'integer', 'ip', 'iso', 'isoDate', 'isoDuration',
  'items', 'keep', 'keys', 'label', 'length', 'less', 'lowercase', 'map', 'match', 'max',
  'maxArity', 'message', 'messages', 'meta', 'min', 'minArity', 'multiple', 'nand',
  'negative', 'normalize', 'note', 'or', 'ordered', 'oxor', 'pattern', 'port', 'positive',
  'precision', 'presence', 'raw', 'ref', 'regex', 'rename', 'replace', 'rule', 'schema',
  'sensitive', 'shared', 'sign', 'single', 'sort', 'sparse', 'strict', 'tag', 'tailor',
  'timestamp', 'token', 'trim', 'truncate', 'truthy', 'try', 'unique', 'unit', 'unknown',
  'unsafe', 'uppercase', 'uri', 'uuid', 'warn', 'warning', 'with', 'without', 'xor',
]);

function getDefinition(identifier, sourceCode) {
  for (let scope = sourceCode.getScope(identifier); scope; scope = scope.upper) {
    const variable = scope.set.get(identifier.name);
    if (variable) {
      return variable.defs.length === 1 ? variable.defs[0] : undefined;
    }
  }
}

function getSchemaImportName(identifier, sourceCode, packages) {
  const definition = getDefinition(identifier, sourceCode);
  if (definition?.type !== 'ImportBinding') {
    return undefined;
  }

  const specifier = definition.node;
  const declaration = specifier.parent;
  if (declaration.importKind === 'type' || specifier.importKind === 'type' || !packages.test(declaration.source.value)) {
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
    return zodNamespaces.has(getSchemaImportName(value, sourceCode, zodPackages));
  }

  return value.type === 'MemberExpression' && zodNamespaces.has(getMemberName(value)) && isZodNamespace(value.object, sourceCode);
}

function isJoiNamespace(expression, sourceCode) {
  const value = unwrapTypeScriptExpression(expression);

  return value.type === 'Identifier' && joiNamespaces.has(getSchemaImportName(value, sourceCode, joiPackages));
}

function getSchemaLibrary(expression, sourceCode, seen) {
  const value = unwrapTypeScriptExpression(expression);
  if (value?.type === 'Identifier') {
    const definition = getDefinition(value, sourceCode);
    const declarator = definition?.node;
    if (definition?.type !== 'Variable' || declarator.parent.kind !== 'const' ||
        declarator.id.type !== 'Identifier' || seen.has(declarator)) {
      return undefined;
    }

    seen.add(declarator);
    return getSchemaLibrary(declarator.init, sourceCode, seen);
  }

  if (value?.type !== 'CallExpression') {
    return undefined;
  }

  const callee = unwrapTypeScriptExpression(value.callee);
  if (callee.type === 'Identifier') {
    if (zodFactories.has(getSchemaImportName(callee, sourceCode, zodPackages))) {
      return 'zod';
    }

    return joiFactories.has(getSchemaImportName(callee, sourceCode, joiPackages)) ? 'joi' : undefined;
  }

  if (callee.type !== 'MemberExpression') {
    return undefined;
  }

  const method = getMemberName(callee);
  if (zodFactories.has(method) && isZodNamespace(callee.object, sourceCode)) {
    return 'zod';
  }

  if (joiFactories.has(method) && isJoiNamespace(callee.object, sourceCode)) {
    return 'joi';
  }

  const buildsZodSchema = zodBuilders.has(method) || (method === 'meta' && value.arguments.length > 0);
  const buildsJoiSchema = joiBuilders.has(method);
  if (buildsZodSchema || buildsJoiSchema) {
    const library = getSchemaLibrary(callee.object, sourceCode, seen);
    if ((library === 'zod' && buildsZodSchema) || (library === 'joi' && buildsJoiSchema)) {
      return library;
    }
  }
}

export function isRuntimeSchema(expression, sourceCode) {
  return getSchemaLibrary(expression, sourceCode, new Set()) !== undefined;
}

function getPropertyValue(property) {
  return property.type === 'SpreadElement' ? property.argument : property.value;
}

function getElementValue(element) {
  return element?.type === 'SpreadElement' ? element.argument : element;
}

export function containsRuntimeSchema(expression, sourceCode) {
  const value = unwrapTypeScriptExpression(expression);
  if (value?.type === 'ObjectExpression') {
    return value.properties.some(property => containsRuntimeSchema(getPropertyValue(property), sourceCode));
  }

  if (value?.type === 'ArrayExpression') {
    return value.elements.some(element => containsRuntimeSchema(getElementValue(element), sourceCode));
  }

  return isRuntimeSchema(value, sourceCode);
}
