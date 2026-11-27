import { basename } from 'node:path';

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      wrongFilename: "Declare type aliases and interfaces in a 'types' file or a file with a '.types', '.port', or '.ports' segment.",
    },
  },

  create(context) {
    if (/(?:^types|\.(?:types|ports?))(?:\.|$)/u.test(basename(context.physicalFilename))) {
      return {};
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
