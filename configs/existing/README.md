# Existing lint rules

These rules are enabled by the `existing` and `combined` presets for ESLint and Oxlint.

| Rule | Setting | What it enforces |
| --- | --- | --- |
| [`@stylistic/no-multiple-empty-lines`](https://eslint.style/rules/no-multiple-empty-lines) | `["error", { "max": 1, "maxEOF": 0 }]` | Limits runs of blank lines to one and forbids blank lines at the end of the file. A final newline is allowed. |
| [`@stylistic/no-trailing-spaces`](https://eslint.style/rules/no-trailing-spaces) | `"error"` | Disallows trailing whitespace on all lines, including whitespace-only lines. |
| [`@stylistic/semi`](https://eslint.style/rules/semi) | `["error", "always"]` | Requires semicolons at the end of statements. |
| `@typescript-eslint/explicit-function-return-type` | `"error"` | Requires explicit return types on functions and methods in TypeScript files. |
| `@typescript-eslint/explicit-module-boundary-types` | `"error"` | Requires explicit parameter and return types on exported functions and public methods of exported classes in TypeScript files. |
| `@typescript-eslint/member-ordering` | `"error"` | Requires class and type members to follow a consistent order in TypeScript files. |
| `@typescript-eslint/no-floating-promises` | `"error"` | Flags unhandled promises in TypeScript files. Requires type information. |
| `@typescript-eslint/no-misused-promises` | `"error"` | Flags promises used where a synchronous value or callback is expected in TypeScript files. Requires type information. |
| `@typescript-eslint/no-non-null-assertion` | `"error"` | Flags postfix non-null assertions such as `user!.name`. |
| `@typescript-eslint/no-unsafe-type-assertion` | `"error"` | Flags type assertions that narrow an expression's type. Requires type information. |
| `@typescript-eslint/no-unused-vars` | `"error"` | Flags unused variables, arguments, and caught errors unless their names start with `_`. |
| `eqeqeq` | `"error"` | Requires `===` and `!==` for comparisons. |
| `import-x/no-cycle` | `"error"` | Flags circular dependencies between modules. |
| `import-x/no-relative-packages` | `"error"` | Flags relative imports that cross package boundaries. |
| `import-x/no-self-import` | `"error"` | Flags modules that import themselves. |
| `max-lines` | `"error"` | Limits a file to 300 lines, excluding blank lines and comments. |
| `max-lines-per-function` | `"error"` | Limits a function to 40 lines, excluding blank lines and comment-only lines. |
| `no-console` | `"error"` | Allows `console.warn`, `console.error`, and `console.info` and flags other console calls. |
| `no-magic-numbers` | `"error"` | Requires named constants for numbers such as timeouts and limits. Allows `-1`, `0`, `1`, array indexes, and numbers in TypeScript enums, literal types, type indexes, and readonly fields. |
| `promise/always-return` | `"error"` | Requires `.then()` callbacks to return a value or throw. |
| `promise/catch-or-return` | `"error"` | Requires a promise chain to be returned or have a rejection handler. |
| `promise/no-return-wrap` | `"error"` | Flags unnecessary `Promise.resolve()` or `Promise.reject()` wrappers in promise callbacks. |
| `promise/param-names` | `"error"` | Requires `resolve` and `reject` as Promise executor parameter names. |
| `sonarjs/todo-tag` | `"error"` | Flags `TODO` comments. |
| `unused-imports/no-unused-imports` | `"error"` | Flags unused imports. |

ESLint reports magic numbers as `@typescript-eslint/no-magic-numbers`. Oxlint uses its built-in `no-magic-numbers` rule with the same options. Oxlint also reports unused variables as `eslint/no-unused-vars`, cycles and self-imports under `import`, and member ordering as `ts-eslint/member-ordering`.

Oxlint loads `no-relative-packages` from `eslint-plugin-import-x` under the alias `import-x-js/no-relative-packages`.

## Type-aware linting

ESLint uses the TypeScript project service. Include linted TypeScript files in their nearest `tsconfig.json`.

For rules that require type information in Oxlint, install a [type-aware backend](https://oxc.rs/docs/guide/usage/linter/type-aware#installation) in the consuming project. Run `oxlint --type-aware` or set `options.typeAware` to `true` in the project's root Oxlint config.
