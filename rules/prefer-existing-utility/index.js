import { getUtilityComparisonMessage } from '../../utils/utility-comparisons.js';

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      preferIsNil: 'Use isNil(value) to check for null or undefined.',
      preferNegatedIsNil: 'Use !isNil(value) to check that a value is present.',
      preferIsEmpty: 'Use isEmpty(value) for this zero-length check when value is an array or string.',
      preferNegatedIsEmpty: 'Use !isEmpty(value) for this nonempty check when value is an array or string.',
      preferHasIn: 'Use hasIn(object, [key]) inside a named type guard to check this property and preserve TypeScript narrowing.',
    },
  },

  create(context) {
    return {
      BinaryExpression(node) {
        const messageId = getUtilityComparisonMessage(node, context.sourceCode);

        if (messageId) {
          context.report({ node, messageId });
        }
      },
    };
  },
};
