# `slopguard/prefer-is-nil`

Reports `==`, `===`, `!=`, and `!==` when either operand is the `null` literal or the global `undefined` identifier. Use `isNil(value)` from your project or a package like Lodash to check for either `null` or `undefined`.

## Allowed

```js
const missing = isNil(value);
const present = !isNil(value);
const matches = value === expected;
```

## Reports an error

```js
const missing = value == null;
const isNull = null === value;
const present = value != undefined;
const isDefined = undefined !== value;
```

## Disable the rule

To allow a direct comparison, place the comment immediately above the line with the comparison. The comment applies only to the following line.

### ESLint

```js
// eslint-disable-next-line slopguard/prefer-is-nil
const shouldClear = input === null;
```

### Oxlint

```js
// oxlint-disable-next-line slopguard/prefer-is-nil
const shouldClear = input === null;
```

### Entire project

To disable the rule for a project, set `"slopguard/prefer-is-nil": "off"` under `rules` in its lint config.
