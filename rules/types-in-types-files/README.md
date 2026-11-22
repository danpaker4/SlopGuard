# `slopguard/types-in-types-files`

Requires TypeScript type aliases and interfaces to be declared in files with a `.types`, `.port`, or `.ports` segment in the filename, such as `user.types.ts`, `user.types.d.ts`, or `user-source.port.ts`. This rule allows type imports, type re-exports, and inline type annotations in any file.

## Allowed

`user.types.ts`

```ts
export type UserId = string;

export interface User {
  id: UserId;
}
```

## Reports an error

`user.ts`

```typescript
export type UserId = string;

export interface User {
  id: UserId;
}
```

## Disable the rule

To allow a type alias or interface in another file, place the comment immediately above the line with the declaration. The comment applies only to the following line.

### ESLint

```ts
// eslint-disable-next-line slopguard/types-in-types-files
export type UserId = string;
```

### Oxlint

```ts
// oxlint-disable-next-line slopguard/types-in-types-files
export type UserId = string;
```

### Entire project

To disable the rule for a project, set `"slopguard/types-in-types-files": "off"` under `rules` in its lint config.
