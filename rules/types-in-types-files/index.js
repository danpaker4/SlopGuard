import { basename } from 'node:path';

const typesFilenamePattern = /(?:^types|\.(?:types|ports?))(?:\.d)?\.[cm]?[jt]sx?$/u;
const declarationFilenamePattern = /\.d\.[cm]?ts$/u;

const ignoredStatementTypes = new Set([
  'EmptyStatement',
  'ExportAllDeclaration',
  'ImportDeclaration',
  'TSDeclareFunction',
  'TSImportEqualsDeclaration',
  'TSInterfaceDeclaration',
  'TSTypeAliasDeclaration',
]);

const ambientDeclarationTypes = new Set([
  'ClassDeclaration',
  'FunctionDeclaration',
  'TSEnumDeclaration',
  'TSModuleDeclaration',
  'VariableDeclaration',
]);

function isAllowedDeclaration(declaration) {
  if (!declaration) {
    return true;
  }

  if (
    declaration.type === 'TSTypeAliasDeclaration' ||
    declaration.type === 'TSInterfaceDeclaration' ||
    declaration.type === 'TSDeclareFunction'
  ) {
    return true;
  }

  return ambientDeclarationTypes.has(declaration.type) && declaration.declare === true;
}

function isAllowedInTypesFile(statement) {
  if (ignoredStatementTypes.has(statement.type)) {
    return true;
  }

  if (statement.type === 'ExportNamedDeclaration') {
    if (statement.exportKind === 'type' || !statement.declaration) {
      return true;
    }

    return isAllowedDeclaration(statement.declaration);
  }

  if (statement.type === 'ExportDefaultDeclaration') {
    return (
      statement.declaration.type === 'TSInterfaceDeclaration' ||
      statement.declaration.type === 'Identifier'
    );
  }

  return isAllowedDeclaration(statement);
}

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      wrongFilename: "Declare type aliases and interfaces in a 'types' file or a file with a '.types', '.port', or '.ports' segment.",
      runtimeInTypesFile: "Move runtime declarations out of 'types' and 'port' files.",
    },
  },

  create(context) {
    const fileName = basename(context.physicalFilename);

    if (typesFilenamePattern.test(fileName)) {
      if (declarationFilenamePattern.test(fileName)) {
        return {};
      }

      return {
        Program(node) {
          for (const statement of node.body) {
            if (!isAllowedInTypesFile(statement)) {
              context.report({ node: statement, messageId: 'runtimeInTypesFile' });
            }
          }
        },
      };
    }

    function reportDeclaration(node) {
      context.report({ node, messageId: 'wrongFilename' });
    }

    return {
      TSTypeAliasDeclaration: reportDeclaration,
      TSInterfaceDeclaration: reportDeclaration,
    };
  },
};
