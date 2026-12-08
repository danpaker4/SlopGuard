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
      preferIsString: `Use isString(value) to check for a string. ${lodashImportHint}`,
      preferNegatedIsString: `Use !isString(value) to check that the value is not a string. ${lodashImportHint}`,
      preferIsNumber: `Use isNumber(value) to check for a number. ${lodashImportHint}`,
      preferNegatedIsNumber: `Use !isNumber(value) to check that the value is not a number. ${lodashImportHint}`,
      preferIsBoolean: `Use isBoolean(value) to check for a boolean. ${lodashImportHint}`,
      preferNegatedIsBoolean: `Use !isBoolean(value) to check that the value is not a boolean. ${lodashImportHint}`,
      preferIsSymbol: `Use isSymbol(value) to check for a symbol. ${lodashImportHint}`,
      preferNegatedIsSymbol: `Use !isSymbol(value) to check that the value is not a symbol. ${lodashImportHint}`,
      preferIsFunction: `Use isFunction(value) to check for a function. ${lodashImportHint}`,
      preferNegatedIsFunction: `Use !isFunction(value) to check that the value is not a function. ${lodashImportHint}`,
      preferIsError: `Use isError(value) to check for an Error. ${lodashImportHint}`,
      preferIsDate: `Use isDate(value) to check for a Date. ${lodashImportHint}`,
      preferIsRegExp: `Use isRegExp(value) to check for a RegExp. ${lodashImportHint}`,
      preferIsMap: `Use isMap(value) to check for a Map. ${lodashImportHint}`,
      preferIsSet: `Use isSet(value) to check for a Set. ${lodashImportHint}`,
      preferIsWeakMap: `Use isWeakMap(value) to check for a WeakMap. ${lodashImportHint}`,
      preferIsWeakSet: `Use isWeakSet(value) to check for a WeakSet. ${lodashImportHint}`,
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
