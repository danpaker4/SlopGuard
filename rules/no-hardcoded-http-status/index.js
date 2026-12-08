import { isComparisonOperator } from '../../utils/comparisons.js';
import { unwrapTypeScriptExpression } from '../../utils/declarations.js';

const httpStatusCodes = new Set([
  100, 101, 102, 103,
  200, 201, 202, 203, 204, 205, 206, 207, 208, 226,
  300, 301, 302, 303, 304, 305, 307, 308,
  400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 418,
  421, 422, 423, 424, 425, 426, 428, 429, 431, 451,
  500, 501, 502, 503, 504, 505, 506, 507, 508, 510, 511,
]);

const statusCallMethods = new Set(['status', 'sendStatus', 'statusCode']);
const responsePropertyNames = new Set(['response', 'responses']);
const statusPropertyNames = new Set(['status', 'statusCode', 'httpStatus', 'httpStatusCode']);
const replyReceiverPattern = /(?:^|[_-])(?:res|reply|response|http|ctx)(?:$|[_-]|s$)|Response$|Reply$/iu;
const statusNamePattern = /(?:^|_)status(?:es|code|codes)?(?:_|$)|status(?:Code|Codes|es)?$|httpStatus/iu;

function getHttpStatusLiteral(node, allowNumericString = false) {
  const value = unwrapTypeScriptExpression(node);

  if (value?.type !== 'Literal') {
    return undefined;
  }

  if (typeof value.value === 'number' && Number.isInteger(value.value) && httpStatusCodes.has(value.value)) {
    return value.value;
  }

  if (allowNumericString && typeof value.value === 'string' && /^[1-5]\d{2}$/u.test(value.value)) {
    const parsed = Number(value.value);

    return httpStatusCodes.has(parsed) ? parsed : undefined;
  }

  return undefined;
}

function getPropertyKeyName(property) {
  if (property.computed) {
    return property.key.type === 'Literal' && typeof property.key.value === 'string'
      ? property.key.value
      : undefined;
  }

  if (property.key.type === 'Identifier') {
    return property.key.name;
  }

  return property.key.type === 'Literal' && typeof property.key.value === 'string'
    ? property.key.value
    : undefined;
}

function getMemberPropertyName(member) {
  if (member.computed) {
    return member.property.type === 'Literal' && typeof member.property.value === 'string'
      ? member.property.value
      : undefined;
  }

  return member.property.type === 'Identifier' ? member.property.name : undefined;
}

function getRootName(node) {
  const value = unwrapTypeScriptExpression(node);

  if (!value) {
    return undefined;
  }

  if (value.type === 'Identifier') {
    return value.name;
  }

  if (value.type === 'MemberExpression') {
    return getMemberPropertyName(value) ?? getRootName(value.object);
  }

  if (value.type === 'CallExpression' && value.callee.type === 'MemberExpression') {
    return getRootName(value.callee.object);
  }

  return undefined;
}

function isStatusReference(node) {
  const value = unwrapTypeScriptExpression(node);

  if (!value) {
    return false;
  }

  if (value.type === 'Identifier') {
    return statusNamePattern.test(value.name);
  }

  if (value.type === 'MemberExpression') {
    const propertyName = getMemberPropertyName(value);

    return Boolean(propertyName && statusNamePattern.test(propertyName));
  }

  if (value.type === 'ChainExpression') {
    return isStatusReference(value.expression);
  }

  return false;
}

function isReplyReceiver(node) {
  const name = getRootName(node);

  return Boolean(name && replyReceiverPattern.test(name));
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      hardcodedHttpStatus: 'Use a named HTTP status code from a status code library (such as StatusCodes or HttpStatusCode) instead of {{code}}.',
    },
  },

  create(context) {
    const reported = new Set();

    function report(node, code) {
      if (reported.has(node)) {
        return;
      }

      reported.add(node);
      context.report({ node, messageId: 'hardcodedHttpStatus', data: { code: String(code) } });
    }

    function checkStatusCollection(node) {
      const value = unwrapTypeScriptExpression(node);

      if (!value) {
        return;
      }

      const code = getHttpStatusLiteral(value);

      if (code !== undefined) {
        report(value, code);

        return;
      }

      if (value.type === 'ArrayExpression') {
        for (const element of value.elements) {
          const itemCode = getHttpStatusLiteral(element);

          if (itemCode !== undefined) {
            report(element, itemCode);
          }
        }
      }
    }

    return {
      CallExpression(node) {
        if (node.callee.type !== 'MemberExpression' || node.arguments.length === 0) {
          return;
        }

        const methodName = getMemberPropertyName(node.callee);

        if (!methodName) {
          return;
        }

        const matchesMethod = statusCallMethods.has(methodName) || (methodName === 'code' && isReplyReceiver(node.callee.object));

        if (!matchesMethod) {
          return;
        }

        const code = getHttpStatusLiteral(node.arguments[0]);

        if (code !== undefined) {
          report(node.arguments[0], code);
        }
      },

      Property(node) {
        const keyName = getPropertyKeyName(node);

        if (!keyName) {
          return;
        }

        if (responsePropertyNames.has(keyName)) {
          const value = unwrapTypeScriptExpression(node.value);

          if (value?.type === 'ObjectExpression') {
            for (const entry of value.properties) {
              if (entry.type !== 'Property' || entry.computed) {
                continue;
              }

              const code = getHttpStatusLiteral(entry.key, true);

              if (code !== undefined) {
                report(entry.key, code);
              }
            }
          }

          return;
        }

        if (statusPropertyNames.has(keyName)) {
          const code = getHttpStatusLiteral(node.value);

          if (code !== undefined) {
            report(node.value, code);
          }
        }
      },

      AssignmentExpression(node) {
        if (node.operator !== '=' || node.left.type !== 'MemberExpression') {
          return;
        }

        const propertyName = getMemberPropertyName(node.left);

        if (!propertyName || !statusPropertyNames.has(propertyName)) {
          return;
        }

        const code = getHttpStatusLiteral(node.right);

        if (code !== undefined) {
          report(node.right, code);
        }
      },

      BinaryExpression(node) {
        if (!isComparisonOperator(node.operator)) {
          return;
        }

        const leftCode = getHttpStatusLiteral(node.left);

        if (leftCode !== undefined && isStatusReference(node.right)) {
          report(node.left, leftCode);

          return;
        }

        const rightCode = getHttpStatusLiteral(node.right);

        if (rightCode !== undefined && isStatusReference(node.left)) {
          report(node.right, rightCode);
        }
      },

      SwitchStatement(node) {
        if (!isStatusReference(node.discriminant)) {
          return;
        }

        for (const switchCase of node.cases) {
          const code = getHttpStatusLiteral(switchCase.test);

          if (code !== undefined) {
            report(switchCase.test, code);
          }
        }
      },

      VariableDeclarator(node) {
        if (node.id.type !== 'Identifier' || !statusNamePattern.test(node.id.name)) {
          return;
        }

        checkStatusCollection(node.init);
      },
    };
  },
};
