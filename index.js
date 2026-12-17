import packageInfo from './package.json' with { type: 'json' };
import blankLineBeforeReturn from './rules/blank-line-before-return/index.js';
import blankLinesAroundIf from './rules/blank-lines-around-if/index.js';
import blankLinesBetweenControlFlowGroups from './rules/blank-lines-between-control-flow-groups/index.js';
import blankLinesBetweenDeclarations from './rules/blank-lines-between-declarations/index.js';
import constsInConstsFiles from './rules/consts-in-consts-files/index.js';
import maxFilesPerDirectory from './rules/max-files-per-directory/index.js';
import maxLinesPerFunction from './rules/max-lines-per-function/index.js';
import namedTypesInFunctions from './rules/named-types-in-functions/index.js';
import noAny from './rules/no-any/index.js';
import noChainedAssertions from './rules/no-chained-assertions/index.js';
import noComments from './rules/no-comments/index.js';
import noFor from './rules/no-for/index.js';
import noHardcodedHttpStatus from './rules/no-hardcoded-http-status/index.js';
import noHelpersInClassFiles from './rules/no-helpers-in-class-files/index.js';
import noLet from './rules/no-let/index.js';
import noMeaninglessUnknownAliases from './rules/no-meaningless-unknown-aliases/index.js';
import noNestedNamedFunctions from './rules/no-nested-named-functions/index.js';
import noObjectType from './rules/no-object-type/index.js';
import noRedundantTypeof from './rules/no-redundant-typeof/index.js';
import noTypeofOutsideGuards from './rules/no-typeof-outside-guards/index.js';
import noUnsafeDictionaryValues from './rules/no-unsafe-dictionary-values/index.js';
import noVar from './rules/no-var/index.js';
import preferExistingUtility from './rules/prefer-existing-utility/index.js';
import preferNamedPredicates from './rules/prefer-named-predicates/index.js';
import schemasInSchemasFiles from './rules/schemas-in-schemas-files/index.js';
import singleLineImports from './rules/single-line-imports/index.js';
import typesInTypesFiles from './rules/types-in-types-files/index.js';

export default {
  meta: {
    name: packageInfo.name,
    version: packageInfo.version,
    namespace: 'slopguard',
  },
  rules: {
    'blank-line-before-return': blankLineBeforeReturn,
    'blank-lines-around-if': blankLinesAroundIf,
    'blank-lines-between-control-flow-groups': blankLinesBetweenControlFlowGroups,
    'blank-lines-between-declarations': blankLinesBetweenDeclarations,
    'consts-in-consts-files': constsInConstsFiles,
    'max-files-per-directory': maxFilesPerDirectory,
    'max-lines-per-function': maxLinesPerFunction,
    'named-types-in-functions': namedTypesInFunctions,
    'no-any': noAny,
    'no-chained-assertions': noChainedAssertions,
    'no-comments': noComments,
    'no-for': noFor,
    'no-hardcoded-http-status': noHardcodedHttpStatus,
    'no-helpers-in-class-files': noHelpersInClassFiles,
    'no-let': noLet,
    'no-meaningless-unknown-aliases': noMeaninglessUnknownAliases,
    'no-nested-named-functions': noNestedNamedFunctions,
    'no-object-type': noObjectType,
    'no-redundant-typeof': noRedundantTypeof,
    'no-typeof-outside-guards': noTypeofOutsideGuards,
    'no-unsafe-dictionary-values': noUnsafeDictionaryValues,
    'no-var': noVar,
    'prefer-existing-utility': preferExistingUtility,
    'prefer-named-predicates': preferNamedPredicates,
    'schemas-in-schemas-files': schemasInSchemasFiles,
    'single-line-imports': singleLineImports,
    'types-in-types-files': typesInTypesFiles,
  },
};
