# Custom lint rules

- [`slopguard/blank-line-before-return`](./blank-line-before-return/README.md) requires a blank line before a `return` that follows another statement.
- [`slopguard/blank-lines-around-if`](./blank-lines-around-if/README.md) requires blank lines between `if` statements and adjacent statements.
- [`slopguard/blank-lines-between-declarations`](./blank-lines-between-declarations/README.md) requires a blank line between adjacent function declarations, type aliases, interfaces, and file- or block-scoped `const` declarations outside functions.
- [`slopguard/consts-in-consts-files`](./consts-in-consts-files/README.md) requires file-level `const` declarations to be in files with a `.consts` segment in the name. Arrow functions and function expressions can be declared in any file.
- [`slopguard/named-types-in-functions`](./named-types-in-functions/README.md) requires named types for inline type combinations in functions.
- [`slopguard/no-any`](./no-any/README.md) reports explicit TypeScript `any` types.
- [`slopguard/no-chained-assertions`](./no-chained-assertions/README.md) reports consecutive TypeScript type assertions.
- [`slopguard/no-comments`](./no-comments/README.md) reports line and block comments.
- [`slopguard/no-let`](./no-let/README.md) reports `let` declarations.
- [`slopguard/no-redundant-typeof`](./no-redundant-typeof/README.md) reports redundant `typeof` checks. Opt-in.
- [`slopguard/no-var`](./no-var/README.md) reports `var` declarations.
- [`slopguard/prefer-is-nil`](./prefer-is-nil/README.md) requires `isNil` for null and undefined checks.
- [`slopguard/schemas-in-schemas-files`](./schemas-in-schemas-files/README.md) requires file-level Zod schemas to be declared in files with a `.schemas` segment in the name.
- [`slopguard/single-line-imports`](./single-line-imports/README.md) requires one single-line import declaration per module specifier.
- [`slopguard/types-in-types-files`](./types-in-types-files/README.md) requires type aliases and interfaces to be declared in files with a `.types` segment in the name.
