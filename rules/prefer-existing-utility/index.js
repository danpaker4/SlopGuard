import { getUtilityComparisonMessage } from '../../utils/utility-comparisons.js';

const lodashImportHint = 'Import from the workspace\'s lodash or lodash-es dependency. Add lodash to the workspace if neither is declared.';

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      preferIsNull: `Use isNull(value) to check for null. ${lodashImportHint}`,
      preferNegatedIsNull: `Use !isNull(value) to check that the value differs from null. ${lodashImportHint}`,
      preferIsUndefined: `Use isUndefined(value) to check for undefined. ${lodashImportHint}`,
      preferNegatedIsUndefined: `Use !isUndefined(value) to check that the value is defined. ${lodashImportHint}`,
      preferIsNil: `Use isNil(value) to check for null or undefined. ${lodashImportHint}`,
      preferNegatedIsNil: `Use !isNil(value) to check that the value is present. ${lodashImportHint}`,
      preferIsEmpty: `Use isEmpty(value) for this zero-length check when value is an array or string. ${lodashImportHint}`,
      preferNegatedIsEmpty: `Use !isEmpty(value) for this nonempty check when value is an array or string. ${lodashImportHint}`,
      preferHasIn: `Use hasIn(object, [key]) inside a named type guard to check this property and preserve TypeScript narrowing. ${lodashImportHint}`,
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
