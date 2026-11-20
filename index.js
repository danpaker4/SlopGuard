import packageInfo from './package.json' with { type: 'json' };
import blankLineBeforeReturn from './rules/blank-line-before-return/index.js';
import blankLinesAroundIf from './rules/blank-lines-around-if/index.js';
import blankLinesBetweenDeclarations from './rules/blank-lines-between-declarations/index.js';
import constsInConstsFiles from './rules/consts-in-consts-files/index.js';
import namedTypesInFunctions from './rules/named-types-in-functions/index.js';
import noAny from './rules/no-any/index.js';
import noChainedAssertions from './rules/no-chained-assertions/index.js';
import noComments from './rules/no-comments/index.js';
import noLet from './rules/no-let/index.js';
import noRedundantTypeof from './rules/no-redundant-typeof/index.js';
import noVar from './rules/no-var/index.js';
import preferIsNil from './rules/prefer-is-nil/index.js';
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
    'blank-lines-between-declarations': blankLinesBetweenDeclarations,
    'consts-in-consts-files': constsInConstsFiles,
    'named-types-in-functions': namedTypesInFunctions,
    'no-any': noAny,
    'no-chained-assertions': noChainedAssertions,
    'no-comments': noComments,
    'no-let': noLet,
    'no-redundant-typeof': noRedundantTypeof,
    'no-var': noVar,
    'prefer-is-nil': preferIsNil,
    'schemas-in-schemas-files': schemasInSchemasFiles,
    'single-line-imports': singleLineImports,
    'types-in-types-files': typesInTypesFiles,
  },
};
