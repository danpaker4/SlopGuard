import { basename } from 'node:path';
import { getFileLevelConst, unwrapTypeScriptExpression } from '../../utils/declarations.js';
import { containsRuntimeSchema, isRuntimeSchemaFactory } from '../../utils/runtime-schema.js';

const ignoredStatementTypes = new Set([
  'EmptyStatement',
  'ExportAllDeclaration',
  'ImportDeclaration',
  'TSInterfaceDeclaration',
  'TSTypeAliasDeclaration',
]);

function isFunctionExpression(expression) {
  const value = unwrapTypeScriptExpression(expression);

  return value?.type === 'ArrowFunctionExpression' || value?.type === 'FunctionExpression';
}

function isAllowedInSchemasFile(statement, sourceCode, segment) {
  if (ignoredStatementTypes.has(statement.type)) {
    return true;
  }

  const schemaOptions = { allowImportedSchemas: true, segment };

  if (statement.type === 'ExportDefaultDeclaration') {
    return containsRuntimeSchema(statement.declaration, sourceCode, schemaOptions);
  }

  const isExported = statement.type === 'ExportNamedDeclaration';

  if (isExported && (statement.exportKind === 'type' || !statement.declaration)) {
    return true;
  }

  const declaration = isExported ? statement.declaration : statement;

  if (declaration.type === 'TSTypeAliasDeclaration' || declaration.type === 'TSInterfaceDeclaration') {
    return true;
  }

  if (declaration.type === 'FunctionDeclaration') {
    return !isExported || isRuntimeSchemaFactory(declaration, sourceCode, schemaOptions);
  }

  if (declaration.type === 'VariableDeclaration') {
    if (declaration.declare) {
      return true;
    }

    return declaration.declarations.every((declarator) => (
      containsRuntimeSchema(declarator.init, sourceCode, schemaOptions) ||
      isRuntimeSchemaFactory(declarator.init, sourceCode, schemaOptions) ||
      (!isExported && isFunctionExpression(declarator.init))
    ));
  }

  return false;
}

export default {
  meta: {
    type: 'suggestion',
    schema: [{ type: 'string', pattern: '^[a-zA-Z0-9_-]+$' }],
    messages: {
      wrongFilename: "Declare file-level schemas in a file with a '{{segment}}' filename segment.",
      nonSchemaInSchemasFile: "Move non-schema declarations out of '{{segment}}' files.",
    },
  },

  create(context) {
    const [segment = 'schemas'] = context.options;

    if (basename(context.physicalFilename).split('.').includes(segment)) {
      return {
        Program(node) {
          for (const statement of node.body) {
            if (!isAllowedInSchemasFile(statement, context.sourceCode, segment)) {
              context.report({ node: statement, messageId: 'nonSchemaInSchemasFile', data: { segment } });
            }
          }
        },
      };
    }

    return {
      VariableDeclaration(node) {
        const declaration = getFileLevelConst(node);
        if (declaration && node.declarations.some(declarator => (
          declarator.id.type === 'Identifier' && containsRuntimeSchema(declarator.init, context.sourceCode)
        ))) {
          context.report({ node: declaration, messageId: 'wrongFilename', data: { segment } });
        }
      },
      ExportDefaultDeclaration(node) {
        const value = unwrapTypeScriptExpression(node.declaration);
        if (value.type !== 'Identifier' && containsRuntimeSchema(value, context.sourceCode)) {
          context.report({ node, messageId: 'wrongFilename', data: { segment } });
        }
      },
    };
  },
};
