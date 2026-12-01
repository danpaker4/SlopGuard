# `slopguard/no-comments`

Reports line and block comments, including JSDoc. ESLint and Oxlint disable and enable directives are allowed so you can still make rule exceptions. TypeScript `@ts-expect-error` directives are also allowed, including any description after them; other `@ts-` directives such as `@ts-ignore` are still reported.

The rule allows TypeScript triple-slash `<reference ... />` directives and Node's `/* node:coverage ignore next */` pragma with an optional line count.

Comments may also start with `WARNING:`, `SAFETY:`, or `ATTENTION:` followed by a non-empty explanation.

## Allowed

```js
/// <reference types="vite/client" />

const count = 0;
const url = 'https://example.com';

// WARNING: Round only after summing. Rounding each line can change the invoice total.
/* SAFETY: The schema validates every record before it reaches this code. */
// ATTENTION: Keep the legacy parser until all workers have upgraded.

// @ts-expect-error The legacy client has no type for this option.
legacyClient.connect({ retries: 3 });

/* node:coverage ignore next */
if (process.env.DEBUG) console.log('Debug mode enabled');
```

## Reports an error

```js
// Initialize the count.
const count = 0;

/// Extra slashes still make this a comment.

/* Set the limit. */
const limit = 10;

// WARNING:

// @ts-ignore
legacyClient.connect({ retries: 3 });
```

## Disable the rule

To allow a comment, place the lint directive immediately above the line where the comment starts. The directive applies only to the following line.

### ESLint

```js
// eslint-disable-next-line slopguard/no-comments
/* Copyright notice */
```

### Oxlint

```js
// oxlint-disable-next-line slopguard/no-comments
/* Copyright notice */
```

### Entire project

To disable the rule for a project, set `"slopguard/no-comments": "off"` under `rules` in its lint config.
