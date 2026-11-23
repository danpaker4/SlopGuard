# `slopguard/prefer-existing-utility`

Prefer existing utilities for common checks. Use `isNil` for null or undefined and `isEmpty` for empty arrays or strings. Negate the utility call for the inverse check.

The rule reports equality and inequality comparisons against `null`, global `undefined`, and zero when the other operand is a `.length` property. Zero-length checks are recognized by syntax. Confirm the value is an array or string before using `isEmpty`. Optional chains are allowed. The rule does not autofix comparisons.

Use `hasIn` for property checks that include inherited properties. Put the call inside a named type guard to preserve TypeScript narrowing at the call site. Pass `[key]` to check a single property, including keys that contain dots. The rule reports ordinary `in` expressions in any scope. `for...in` loops and `#private in object` checks are allowed.

## Allowed

```js
const missing = isNil(value);
const present = !isNil(value);
const empty = isEmpty(items);
const hasItems = !isEmpty(items);
const matches = value === expected;
```

```ts
import { hasIn } from 'lodash-es';

type SnapshotWithData = { data: unknown[] };
type SnapshotPayload = SnapshotWithData | { message: string };

function hasSnapshotData(payload: SnapshotPayload): payload is SnapshotWithData {
  return hasIn(payload, ['data']);
}
```

## Reports an error

```js
const missing = value == null;
const present = undefined !== value;
const empty = items.length === 0;
const hasItems = 0 !== items.length;
const hasData = 'data' in payload;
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
