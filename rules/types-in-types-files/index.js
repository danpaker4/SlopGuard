import { basename } from 'node:path';

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      wrongFilename: "Declare type aliases and interfaces in a file with '.types' or '.port' in its name.",
    },
  },

  create(context) {
    if (/\.(?:types|ports?)(?:\.|$)/u.test(basename(context.physicalFilename))) {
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
