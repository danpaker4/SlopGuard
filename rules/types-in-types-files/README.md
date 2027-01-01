# `slopguard/types-in-types-files`

Requires TypeScript type aliases and interfaces to be declared in files such as `types.ts` and `user.types.ts`, or in files with a `.port` or `.ports` segment. This rule allows type imports, type re-exports, and inline type annotations in any file.

Inside a `types`, `.types`, `.port`, or `.ports` file, only type aliases, interfaces, imports, re-exports, and ambient `declare` declarations are allowed (`.d.ts`, `.d.mts`, and `.d.cts` declaration files are exempt). Runtime declarations — such as `const`, `let`, `var`, `enum`, `function`, `class`, and executable statements — are reported so they live in a dedicated consts, utils, model, or implementation file.

## Allowed

`user.types.ts`

```ts
export type UserId = string;

export interface User {
  id: UserId;
}
```

`media.consts.ts`

```ts
export const MEDIA_KINDS = {
  image: 'Image',
  video: 'Video',
} as const;
```

`media.types.ts`

```ts
import type { MEDIA_KINDS } from './media.consts';

export type MediaKind = (typeof MEDIA_KINDS)[keyof typeof MEDIA_KINDS];

export interface MediaItem {
  id: string;
  kind: MediaKind;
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

`media.types.ts`

```typescript
export enum MediaKind {
  Image = 'Image',
  Video = 'Video',
}

export const IMAGE_KINDS = [MediaKind.Image];
```

## Disable the rule

To allow a type alias or interface in another file, or a runtime declaration in a types or port file, place the comment immediately above the line with the declaration. The comment applies only to the following line.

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
