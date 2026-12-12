# SlopGuard

[![license](https://img.shields.io/npm/l/slopguard-plugin)](./LICENSE)
[![node](https://img.shields.io/node/v/slopguard-plugin)](#requirements)
[![eslint](https://img.shields.io/npm/dependency-version/slopguard-plugin/peer/eslint)](https://eslint.org)
[![oxlint](https://img.shields.io/npm/dependency-version/slopguard-plugin/peer/oxlint)](https://oxc.rs/docs/guide/usage/linter)

Custom lint rules for ESLint and Oxlint.

## Installation

Install SlopGuard next to the linter you use.

```sh
npm install --save-dev slopguard-plugin eslint
```

```sh
npm install --save-dev slopguard-plugin oxlint
```

### Requirements

| Tool | Supported versions |
| --- | --- |
| Node.js | 20.19+ (20.x), 22.13+ (22.x), or 24+ |
| ESLint | 9.x or 10.x |
| Oxlint | 1.55+ |

You need ESLint or Oxlint, not both.

## Presets

| Preset | Rules |
| --- | --- |
| [`custom`](./rules/README.md) | Enables all SlopGuard rules as errors. |
| [`existing`](./configs/existing/README.md) | For selected built-in and third-party lint rules. |
| `combined` | Applies `existing` and `custom`. |

The `/eslint` and `/oxlint` imports are aliases for their respective `custom` presets.

### Oxlint

Choose the example that matches your project's config file.

#### `.oxlintrc.json`

```json
{
  "extends": ["./node_modules/slopguard-plugin/configs/combined/oxlint/config.json"]
}
```

Replace `combined` in the path with `custom` or `existing` to select another preset.

#### `oxlint.config.ts`

```ts
import slopguard from 'slopguard-plugin/oxlint/combined';

export default { extends: [slopguard] };
```

Replace `combined` with `custom` or `existing` to select another preset.

### ESLint

Add the preset to `eslint.config.mjs`.

```js
import slopguard from 'slopguard-plugin/eslint/combined';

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
    { "name": "slopguard", "specifier": "slopguard-plugin" }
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
    { name: 'slopguard', specifier: 'slopguard-plugin' },
  ],
  rules: {
    'slopguard/no-let': 'error',
  },
};
```

### ESLint

Import the plugin in `eslint.config.mjs`.

```js
import slopguard from 'slopguard-plugin';

export default [
  {
    plugins: { slopguard },
    rules: { 'slopguard/no-let': 'error' },
  },
];
```

## Autofix

Run ESLint or Oxlint with `--fix` to apply supported fixes.
