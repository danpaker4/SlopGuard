# `slopguard/no-comments`

Reports line and block comments, including JSDoc. ESLint and Oxlint disable and enable directives are allowed so you can still make rule exceptions. TypeScript `@ts-expect-error` directives are also allowed, including any description after them; other `@ts-` directives such as `@ts-ignore` are still reported.

The rule allows TypeScript triple-slash `<reference ... />` directives and Node's `/* node:coverage ignore next */` pragma with an optional line count.

Comments may also start with `WARNING:`, `SAFETY:`, or `ATTENTION:` followed by a non-empty explanation.

JSDoc comments (`/** ... */`) that start with a `@deprecated` tag are allowed, so `typescript/no-deprecated` and editors can show the deprecation. Text after the tag, including later lines, is the deprecation message. A JSDoc comment with a description or another tag before `@deprecated` is still reported, as are `@deprecated` line comments and non-JSDoc block comments.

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

/** @deprecated */
export const oldLimit = 10;

/** @deprecated Use registerPayloadValidator. */
export function registerValidator() {}

/**
 * @deprecated Use createPayloadClient.
 * Removed in the next major version.
 */
export function createClient() {}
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

// @deprecated Use registerPayloadValidator.

/* @deprecated Use registerPayloadValidator. */

/**
 * Registers a validator for incoming messages.
 * @deprecated Use registerPayloadValidator.
 */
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
