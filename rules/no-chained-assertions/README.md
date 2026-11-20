# `slopguard/no-chained-assertions`

Reports consecutive TypeScript type assertions. The rule covers `as` assertions, angle-bracket assertions, and chains that mix the two forms.

## Allowed

```ts
const id = 'user-1' as string;
const settings = { retries: 3 } as const satisfies { retries: number };
```

## Reports an error

```ts
const user = input as unknown as User;
const admin = <Admin><unknown>input;
```

## Disable the rule

To allow a chained assertion, place the comment immediately above the line where the assertion starts. The comment applies only to the following line.

### ESLint

```ts
// eslint-disable-next-line slopguard/no-chained-assertions
const user = input as unknown as User;
```

### Oxlint

```ts
// oxlint-disable-next-line slopguard/no-chained-assertions
const user = input as unknown as User;
```

### Entire project

To disable the rule for a project, set `"slopguard/no-chained-assertions": "off"` under `rules` in its lint config.
