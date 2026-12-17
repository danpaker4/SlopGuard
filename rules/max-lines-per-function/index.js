import { unwrapTypeScriptExpression } from '../../utils/declarations.js';

const LINE_BREAK = /\r\n|[\r\n\u2028\u2029]/u;
const NON_LINE_BREAK_CHARACTERS = /[^\r\n\u2028\u2029]/gu;

function countCodeLinesByPosition(sourceCode) {
  const { text } = sourceCode;
  const textWithoutComments = sourceCode.getAllComments().reduceRight((result, { range: [start, end] }) => (
    result.slice(0, start) + result.slice(start, end).replace(NON_LINE_BREAK_CHARACTERS, ' ') + result.slice(end)
  ), text);

  return textWithoutComments.split(LINE_BREAK).reduce((totals, line) => {
    totals.push(totals.at(-1) + (line.trim() ? 1 : 0));
    return totals;
  }, [0]);
}

function getDottedNames(node) {
  if (node.type === 'Identifier') {
    return [node.name];
  }

  if (node.type === 'MemberExpression' && !node.computed) {
    return [...getDottedNames(node.object), node.property.name];
  }

  return [];
}

function getCalleeNames({ callee }) {
  if (callee.type === 'CallExpression') {
    return getDottedNames(callee.callee);
  }

  return getDottedNames(callee.type === 'TaggedTemplateExpression' ? callee.tag : callee);
}

function getOutermostExpression(node) {
  const { parent } = node;
  return unwrapTypeScriptExpression(parent) === parent ? node : getOutermostExpression(parent);
}

function isExemptFunction(node, ignoredCallees) {
  const expression = getOutermostExpression(node);
  const { parent } = expression;

  if (parent.type !== 'CallExpression') {
    return false;
  }

  return parent.callee === expression || getCalleeNames(parent).some(name => ignoredCallees.has(name));
}

export default {
  meta: {
    type: 'suggestion',
    schema: [{
      type: 'object',
      properties: {
        max: { type: 'integer', minimum: 0 },
        ignoreCallbacksOf: { type: 'array', items: { type: 'string' }, uniqueItems: true },
      },
      additionalProperties: false,
    }],
    messages: {
      tooManyLines: 'This function has {{count}} lines of code. The maximum is {{max}}.',
    },
  },

  create(context) {
    const { sourceCode } = context;
    const { max = 40, ignoreCallbacksOf = ['describe'] } = context.options[0] ?? {};
    const ignoredCallees = new Set(ignoreCallbacksOf);
    const longFunctions = [];

    function collectLongFunction(node) {
      const { start, end } = node.loc;

      if (end.line - start.line + 1 > max && !isExemptFunction(node, ignoredCallees)) {
        longFunctions.push(node);
      }
    }

    return {
      ArrowFunctionExpression: collectLongFunction,
      FunctionDeclaration: collectLongFunction,
      FunctionExpression: collectLongFunction,
      'Program:exit'() {
        if (longFunctions.length === 0) {
          return;
        }

        const codeLines = countCodeLinesByPosition(sourceCode);

        longFunctions.forEach((node) => {
          const { start, end } = node.loc;
          const count = codeLines[end.line] - codeLines[start.line - 1];

          if (count > max) {
            context.report({
              loc: { start, end: node.body.loc.start },
              messageId: 'tooManyLines',
              data: { count, max },
            });
          }
        });
      },
    };
  },
};
