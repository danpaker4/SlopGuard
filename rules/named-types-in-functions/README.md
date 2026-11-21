# `slopguard/named-types-in-functions`

Use a single type name, keyword, or literal type — optionally wrapped in `Promise<T>`, `T[]`, or `readonly T[]` — in function parameters, return annotations, local annotations, and generic constraints or defaults. Move inline unions, intersections, object and function shapes, tuples, and other generic types such as `Pick` or `Record` to a named type.

## Allowed

`user.types.ts`

```ts
import type { Account, User } from './models.types';

export type AccountUser = Account & User;
export type UserPreview = Pick<User, 'id'>;
export type UsersById = Record<string, User>;
```

`user.ts`

```ts
import type { AccountUser, UserPreview, UsersById } from './user.types';

function getUsersById(user: AccountUser): UsersById {
  const preview: UserPreview = user;

  return { [preview.id]: user };
}
```

## Reports an error

```ts
function getUsersById(user: Account & User): Record<string, User> {
  const preview: Pick<User, 'id'> = user;

  return { [preview.id]: user };
}
```

## Disable the rule

To allow an inline type, place the comment immediately above the line where the type starts. The comment applies only to the following line.

### ESLint

```ts
// eslint-disable-next-line slopguard/named-types-in-functions
function getUserId(user: Account & User) {
  return user.id;
}
```

### Oxlint

```ts
// oxlint-disable-next-line slopguard/named-types-in-functions
function getUserId(user: Account & User) {
  return user.id;
}
```

### Entire project

To disable the rule for a project, set `"slopguard/named-types-in-functions": "off"` under `rules` in its lint config.
