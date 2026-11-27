import { basename } from 'node:path';
import { getFileLevelConst, unwrapTypeScriptExpression } from '../../utils/declarations.js';

const staticUnaryOperators = new Set(['-', '+', '!', '~', 'void']);
const staticBinaryOperators = new Set(['+', '-', '*', '/', '%', '**', '<<', '>>', '>>>', '|', '&', '^']);

function isSchemaName(name) {
  return /schema/iu.test(name);
}

function isObjectFreezeCall(node) {
  return (
    node.arguments.length === 1 &&
    node.callee.type === 'MemberExpression' &&
    !node.callee.computed &&
    node.callee.object.type === 'Identifier' &&
    node.callee.object.name === 'Object' &&
    node.callee.property.type === 'Identifier' &&
    node.callee.property.name === 'freeze' &&
    isStaticConstant(node.arguments[0])
  );
}

function isStaticConstant(node) {
  const value = unwrapTypeScriptExpression(node);
  if (!value) {
    return false;
  }

  switch (value.type) {
    case 'Literal':
      return true;
    case 'Identifier':
      return value.name === 'undefined';
    case 'TemplateLiteral':
      return value.expressions.every(isStaticConstant);
    case 'UnaryExpression':
      return staticUnaryOperators.has(value.operator) && isStaticConstant(value.argument);
    case 'BinaryExpression':
      return staticBinaryOperators.has(value.operator) && isStaticConstant(value.left) && isStaticConstant(value.right);
    case 'ArrayExpression':
      return value.elements.every(element => (
        element === null || isStaticConstant(element.type === 'SpreadElement' ? element.argument : element)
      ));
    case 'ObjectExpression':
      return value.properties.every(property => (
        property.type === 'SpreadElement'
          ? isStaticConstant(property.argument)
          : !property.method &&
            property.kind === 'init' &&
            (!property.computed || isStaticConstant(property.key)) &&
            isStaticConstant(property.value)
      ));
    case 'CallExpression':
      return isObjectFreezeCall(value);
    default:
      return false;
  }
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      wrongFilename: "Declare file-level constants in a file with a 'consts' filename segment.",
    },
  },

  create(context) {
    if (/(?:^|\.)consts(?:\.|$)/u.test(basename(context.physicalFilename))) {
      return {};
    }

    return {
      VariableDeclaration(node) {
        const declaration = getFileLevelConst(node);
        if (!declaration) {
          return;
        }

        const hasConstant = node.declarations.some(declarator => (
          declarator.id.type === 'Identifier' &&
          !isSchemaName(declarator.id.name) &&
          isStaticConstant(declarator.init)
        ));
        if (hasConstant) {
          context.report({ node: declaration, messageId: 'wrongFilename' });
        }
      },
    };
  },
};
