# `slopguard/no-unsafe-dictionary-values`

Reports `any`, `object`, and `{}` as value types in `Record`, index signatures, and mapped types, including when they appear in a union. Use a concrete value type when the dictionary has a known domain. Use `unknown` for intentionally dynamic values and check them at the point of use.

## Reports an error

```ts
export type ShippingQuotesByService = Record<string, object>;
```

## Allowed

```ts
type ShippingQuote = {
  carrier: string;
  priceInCents: number;
};

export type ShippingQuotesByService = Record<string, ShippingQuote>;
```

```ts
type IntegrationMetadata = Record<string, unknown>;

export function countWarnings(metadata: IntegrationMetadata): number {
  const warnings = metadata.warnings;

  return Array.isArray(warnings) ? warnings.length : 0;
}
```

## Disable the rule

Place the applicable comment immediately above the line with the dictionary value type.

### ESLint

```ts
// eslint-disable-next-line slopguard/no-unsafe-dictionary-values
type LegacyQuotes = Record<string, object>;
```

### Oxlint

```ts
// oxlint-disable-next-line slopguard/no-unsafe-dictionary-values
type LegacyQuotes = Record<string, object>;
```

### Entire project

To disable the rule for a project, set `"slopguard/no-unsafe-dictionary-values": "off"` under `rules` in its lint config.
