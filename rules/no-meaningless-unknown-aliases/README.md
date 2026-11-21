# `slopguard/no-meaningless-unknown-aliases`

Reports type aliases whose entire right-hand side is `unknown`. The alias adds a name but no information about the value. Keep `unknown` visible at an input boundary, then validate it as a named domain type.

## Reports an error

```ts
type ContactInput = unknown;

export function importContact(input: ContactInput): void {
  queueContact(input);
}
```

## Allowed

```ts
type Contact = {
  name: string;
  email: string;
};

export function importContact(input: unknown): void {
  if (!isContact(input)) {
    throw new Error('Contact is missing a name or email address.');
  }

  saveContact(input);
}
```

## Disable the rule

Place the applicable comment immediately above the type alias declaration.

### ESLint

```ts
// eslint-disable-next-line slopguard/no-meaningless-unknown-aliases
type LegacyPayload = unknown;
```

### Oxlint

```ts
// oxlint-disable-next-line slopguard/no-meaningless-unknown-aliases
type LegacyPayload = unknown;
```

### Entire project

To disable the rule for a project, set `"slopguard/no-meaningless-unknown-aliases": "off"` under `rules` in its lint config.
