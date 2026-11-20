# `slopguard/no-let`

Reports every `let` declaration, including destructuring and declarations in loop headers.

## Allowed

```js
const count = 0;

for (const item of items) {
  processItem(item);
}
```

## Reports an error

```js
let count = 0;
let { name } = user;

for (let i = 0; i < items.length; i++) {
  processItem(items[i]);
}
```

## Disable the rule

To allow `let`, place the comment immediately above the line with the `let` declaration. The comment applies only to the following line.

### ESLint

```js
// eslint-disable-next-line slopguard/no-let
for (let i = 0; i < items.length; i++) {
  processItem(items[i]);
}
```

### Oxlint

```js
// oxlint-disable-next-line slopguard/no-let
for (let i = 0; i < items.length; i++) {
  processItem(items[i]);
}
```

### Entire project

To disable the rule for a project, set `"slopguard/no-let": "off"` under `rules` in its lint config.
