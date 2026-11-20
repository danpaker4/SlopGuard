# `slopguard/no-redundant-typeof`

Reports `typeof` comparisons whose result is always true or false. It also reports `typeof null`, which always returns `'object'`. A guard can still narrow an unknown value or distinguish members of a union.

Enable this opt-in rule by setting `"slopguard/no-redundant-typeof": "error"` under `rules`. For checks based on TypeScript types, configure ESLint with `@typescript-eslint/parser` and `parserOptions.projectService: true`. Enable `strictNullChecks` in your `tsconfig.json`, directly or through `strict`. Oxlint and ESLint without type information check expressions with types evident from syntax, such as literals.

## Allowed

```ts
function format(value: string | number) {
  return typeof value === 'string' ? value.trim() : value.toFixed(2);
}

function isText(value: unknown) {
  return typeof value === 'string';
}
```

## Reports an error

```ts
function isText(value: string) {
  return typeof value === 'string';
}

const isObject = typeof null === 'object';
```

## Disable the rule

To allow a redundant `typeof` comparison, place the comment immediately above the line with the comparison. The comment applies only to the following line.

### ESLint

```js
// eslint-disable-next-line slopguard/no-redundant-typeof
export const isText = typeof 'hello' === 'string';
```

### Oxlint

```js
// oxlint-disable-next-line slopguard/no-redundant-typeof
export const isText = typeof 'hello' === 'string';
```

### Entire project

To disable the rule for a project, set `"slopguard/no-redundant-typeof": "off"` under `rules` in its lint config.
