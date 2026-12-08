# `slopguard/no-typeof-outside-guards`

Put runtime `typeof` checks in a named type guard so the validation has a reusable name and a declared result. The guard body may use `typeof` when the function declares an explicit type predicate or assertion signature. Equality and inequality comparisons with the string `'undefined'` are allowed as existence checks. TypeScript type queries such as `type Settings = typeof defaultSettings` are also allowed.

## Reports an error

```ts
export function formatIdentifier(input: unknown): string {
  return typeof input === 'bigint' ? input.toString() : 'unknown';
}
```

## Allowed

```ts
const isBigInt = (input: unknown): input is bigint => typeof input === 'bigint';

export function formatIdentifier(input: unknown): string {
  return isBigInt(input) ? input.toString() : 'unknown';
}
```

```ts
export function hasBrowserStorage(): boolean {
  return typeof localStorage !== 'undefined';
}
```

## Disable the rule

Place the applicable comment immediately above the line with the `typeof` check.

### ESLint

```ts
// eslint-disable-next-line slopguard/no-typeof-outside-guards
export const valueType = typeof value;
```

### Oxlint

```ts
// oxlint-disable-next-line slopguard/no-typeof-outside-guards
export const valueType = typeof value;
```

### Entire project

To disable the rule for a project, set `"slopguard/no-typeof-outside-guards": "off"` under `rules` in its lint config.
