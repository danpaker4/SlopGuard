# SlopGuard

Custom lint rules for ESLint and Oxlint.

Install the plugin and its dependencies from this checkout with `npm install --save-dev --install-links <path-to-slopguard>`.

## Presets

| Preset | Rules |
| --- | --- |
| [`custom`](./rules/README.md) | Enables SlopGuard's default rules as errors. Enable opt-in rules individually. |
| [`existing`](./configs/existing/existing-rules.md) | For selected built-in and third-party lint rules. |
| `combined` | Applies `existing` and `custom`. |

The `/eslint` and `/oxlint` imports are aliases for their respective `custom` presets.

Run ESLint or Oxlint with `--fix` to automatically fix supported lint issues.

### Oxlint

Choose the example that matches your project's config file.

#### `.oxlintrc.json`

```json
{
  "extends": ["./node_modules/eslint-plugin-slopguard/configs/combined/oxlint/config.json"]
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

<br>

## Individual rules

Register SlopGuard as a plugin and list the rules you want.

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
