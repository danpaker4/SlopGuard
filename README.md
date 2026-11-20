# Slopguard

Custom lint rules for ESLint and Oxlint.

Install the plugin from this checkout with `npm install --save-dev <path-to-slopguard>`.

## Presets

| Preset | Rules |
| --- | --- |
| `custom` | Enables Slopguard's default rules as errors. Enable opt-in rules individually. |
| `existing` | Reserved for selected ESLint or Oxlint rules. Currently empty. |
| `combined` | Applies `existing` and `custom`. |

The `/eslint` and `/oxlint` imports are aliases for their respective `custom` presets.

### Oxlint

Choose the example that matches your project's config file.

#### `.oxlintrc.json`

```json
{
  "extends": ["./node_modules/eslint-plugin-slopguard/configs/oxlint/combined/config.json"]
}
```

Replace `combined` in the path with `custom` or `existing` to select another preset.

#### `oxlint.config.ts`

```ts
import slopguard from 'eslint-plugin-slopguard/oxlint/combined';

export default { extends: [slopguard] };
```

Replace `combined` with `custom` or `existing` to select another preset.

### ESLint

Add the preset to `eslint.config.mjs`.

```js
import slopguard from 'eslint-plugin-slopguard/eslint/combined';

export default [...slopguard];
```

Replace `combined` with `custom` or `existing` to select another preset.

## Individual rules

Register Slopguard as a plugin and list the rules you want.

### Oxlint

Choose the example that matches your project's config file.

#### `.oxlintrc.json`

```json
{
  "jsPlugins": [
    { "name": "slopguard", "specifier": "eslint-plugin-slopguard" }
  ],
  "rules": {
    "slopguard/no-let": "error"
  }
}
```

#### `oxlint.config.ts`

```ts
export default {
  jsPlugins: [
    { name: 'slopguard', specifier: 'eslint-plugin-slopguard' },
  ],
  rules: {
    'slopguard/no-let': 'error',
  },
};
```

### ESLint

Import the plugin in `eslint.config.mjs`.

```js
import slopguard from 'eslint-plugin-slopguard';

export default [
  {
    plugins: { slopguard },
    rules: { 'slopguard/no-let': 'error' },
  },
];
```

## Rules

- [`slopguard/blank-line-before-return`](./rules/blank-line-before-return/README.md) requires a blank line before a `return` that follows another statement.
- [`slopguard/blank-lines-around-if`](./rules/blank-lines-around-if/README.md) requires blank lines between `if` statements and adjacent statements.
- [`slopguard/blank-lines-between-declarations`](./rules/blank-lines-between-declarations/README.md) requires a blank line between adjacent function declarations, type aliases, interfaces, and file- or block-scoped `const` declarations outside functions.
- [`slopguard/named-types-in-functions`](./rules/named-types-in-functions/README.md) requires named types for inline type combinations in functions.
- [`slopguard/no-any`](./rules/no-any/README.md) reports explicit TypeScript `any` types.
- [`slopguard/no-chained-assertions`](./rules/no-chained-assertions/README.md) reports consecutive TypeScript type assertions.
- [`slopguard/no-comments`](./rules/no-comments/README.md) reports line and block comments.
- [`slopguard/no-let`](./rules/no-let/README.md) reports `let` declarations.
- [`slopguard/no-redundant-typeof`](./rules/no-redundant-typeof/README.md) reports redundant `typeof` checks. Opt-in.
- [`slopguard/no-var`](./rules/no-var/README.md) reports `var` declarations.
- [`slopguard/prefer-is-nil`](./rules/prefer-is-nil/README.md) requires `isNil` for null and undefined checks.
- [`slopguard/single-line-imports`](./rules/single-line-imports/README.md) requires one single-line import declaration per module specifier.
- [`slopguard/types-in-types-files`](./rules/types-in-types-files/README.md) requires type aliases and interfaces to be declared in files with a `.types` segment in the name.
