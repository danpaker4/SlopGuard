# `slopguard/no-var`

Reports every `var` declaration, including destructuring and declarations in loop headers.

## Allowed

```js
const count = 0;

for (const item of items) {
  processItem(item);
}
```

## Reports an error

```js
var count = 0;
var { name } = user;

for (var item of items) {
  processItem(item);
}
```

## Disable the rule

To allow `var`, place the comment immediately above the line with the `var` declaration. The comment applies only to the following line.

### ESLint

```js
// eslint-disable-next-line slopguard/no-var
var legacyConfig = readConfig();
```

### Oxlint

```js
// oxlint-disable-next-line slopguard/no-var
var legacyConfig = readConfig();
```

### Entire project

To disable the rule for a project, set `"slopguard/no-var": "off"` under `rules` in its lint config.
