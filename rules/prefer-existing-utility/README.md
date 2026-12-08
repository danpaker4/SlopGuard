# `slopguard/prefer-existing-utility`

Prefer existing utilities for common checks. Use `isNull` for strict comparisons with `null` and `isUndefined` for strict comparisons with global `undefined`. Use `isNil` for loose comparisons with either value, which match both `null` and `undefined`. Negate the utility call for the inverse check.

Import the utility from the workspace's `lodash` or `lodash-es` dependency. Add `lodash` to the workspace if neither is declared.

The rule recognizes zero-length checks by syntax. Confirm the value is an array or string before using `isEmpty`. Optional chains are allowed. The rule reports diagnostics without autofixing comparisons.

Use `hasIn` for property checks that include inherited properties. Put the call inside a named type guard to preserve TypeScript narrowing at the call site. Pass `[key]` to check a single property, including keys that contain dots.

Use Lodash type guards instead of `typeof` comparisons for `'string'`, `'number'`, `'boolean'`, `'symbol'`, and `'function'` (`isString`, `isNumber`, `isBoolean`, `isSymbol`, `isFunction`) and instead of `instanceof` checks for built-in types (`Error`, `Date`, `RegExp`, `Map`, `Set`, `WeakMap`, `WeakSet` via `isError`, `isDate`, `isRegExp`, `isMap`, `isSet`, `isWeakMap`, `isWeakSet`).

## Allowed

```js
import { isEmpty, isError, isNil, isNull, isString, isUndefined } from 'lodash-es';

const shouldClear = isNull(value);
const missing = isNil(value);
const present = !isNil(value);
const hasCause = !isUndefined(cause);
const empty = isEmpty(items);
const hasItems = !isEmpty(items);
const text = isString(input) ? input : '';
const failure = isError(err) ? err.message : String(err);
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
const shouldClear = value === null;
const missing = value == null;
const present = undefined !== value;
const empty = items.length === 0;
const hasItems = 0 !== items.length;
const hasData = 'data' in payload;
const text = typeof input === 'string' ? input : '';
const failure = err instanceof Error ? err.message : String(err);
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
