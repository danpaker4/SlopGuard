# `slopguard/no-any`

Reports explicit use of the TypeScript `any` type, including in annotations, type assertions, and type arguments.

## Allowed

```ts
const payload: unknown = 'hello';
const values: Array<string> = ['hello'];
```

## Reports an error

```ts
const payload: any = 'hello';
const value = 'hello' as any;
const values: Array<any> = ['hello'];
```

## Disable the rule

To allow `any`, place the comment immediately above the line with the `any` type. The comment applies only to the following line.

### ESLint

```ts
// eslint-disable-next-line slopguard/no-any
const legacyPayload: any = 'hello';
```

### Oxlint

```ts
// oxlint-disable-next-line slopguard/no-any
const legacyPayload: any = 'hello';
```

### Entire project

To disable the rule for a project, set `"slopguard/no-any": "off"` under `rules` in its lint config.
