# SlopGuard

<p align="center"><strong>Custom lint rules for ESLint and Oxlint.</strong></p>

<p align="center">
  <a href="./LICENSE"><img alt="license" src="https://img.shields.io/npm/l/slopguard-plugin"></a>
  <a href="#requirements"><img alt="node" src="https://img.shields.io/badge/node-20.19%2B%20%7C%2022.13%2B%20%7C%2024%2B-44bb00"></a>
  <a href="https://eslint.org"><img alt="eslint" src="https://img.shields.io/badge/eslint-9%20%7C%2010-007ec6"></a>
  <a href="https://oxc.rs/docs/guide/usage/linter"><img alt="oxlint" src="https://img.shields.io/badge/oxlint-1.55%2B-007ec6"></a>
</p>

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
