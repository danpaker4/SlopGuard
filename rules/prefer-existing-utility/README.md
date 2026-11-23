# `slopguard/prefer-existing-utility`

Prefer existing utilities for common checks. Use `isNil` for null or undefined and `isEmpty` for empty arrays or strings. Negate the utility call for the inverse check.

The rule reports equality and inequality comparisons against `null`, global `undefined`, and zero when the other operand is a `.length` property. Zero-length checks are recognized by syntax. Confirm the value is an array or string before using `isEmpty`. Optional chains are allowed. The rule does not autofix comparisons.

## Allowed

```js
const missing = isNil(value);
const present = !isNil(value);
const empty = isEmpty(items);
const hasItems = !isEmpty(items);
const matches = value === expected;
```

## Reports an error

```js
const missing = value == null;
const present = undefined !== value;
const empty = items.length === 0;
const hasItems = 0 !== items.length;
```

## Disable the rule

Place the applicable comment immediately above the comparison when its exact semantics are required.

### ESLint

```js
// eslint-disable-next-line slopguard/prefer-existing-utility
const shouldClear = input === null;
```

### Oxlint

```js
// oxlint-disable-next-line slopguard/prefer-existing-utility
const shouldClear = input === null;
```

### Entire project

Set `"slopguard/prefer-existing-utility": "off"` under `rules` in the lint config.
