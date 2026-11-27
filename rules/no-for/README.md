# `slopguard/no-for`

Reports `for`, `for...in`, and `for...of` loops, including `for await...of`. Prefer `forEach` where it preserves the loop's behavior. Use an exception when the loop needs to exit early or await each iteration in sequence.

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

Place the applicable comment immediately above the loop.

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
