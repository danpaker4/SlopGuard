# `slopguard/no-for`

Reports `for`, `for...in`, and `for...of` loops, including `for await...of`. Prefer `forEach` for synchronous callbacks when it preserves the loop's behavior.

## Allowed

```js
items.forEach((item) => {
  processItem(item);
});
```

## Reports an error

```js
for (const item of items) {
  processItem(item);
}
```

## Disable the rule

Use a rule exception for loops that need control flow such as `break`. Place the applicable comment immediately above the loop.

### ESLint

```js
// eslint-disable-next-line slopguard/no-for
for (const item of items) {
  if (processItem(item)) break;
}
```

### Oxlint

```js
// oxlint-disable-next-line slopguard/no-for
for (const item of items) {
  if (processItem(item)) break;
}
```

### Entire project

Set `"slopguard/no-for": "off"` under `rules` in the lint config.

## Sequential async work

Use `p-map` with `concurrency: 1` when every item in a finite input should be processed in sequence. Return the promise from the mapper so each operation finishes before the next starts.

```js
import pMap from 'p-map';

await pMap(items, (item) => processItem(item), { concurrency: 1 });
```
