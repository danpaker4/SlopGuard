# `slopguard/no-object-type`

Reports the TypeScript `object` keyword type in type aliases, function parameters, return types, properties, variables, and type arguments. Use a named domain type to declare which properties can be used, or accept `unknown` (or `Record<string, unknown>`) at an untrusted boundary and validate it before use.

`WeakMap<object, ...>`, `WeakSet<object>`, and `WeakRef<object>` key type arguments are allowed because TypeScript requires a `WeakKey` constraint there.

## Allowed

```ts
export type ErrorSourceInfo = Record<string, unknown>;

type WeatherReading = {
  stationId: string;
  temperatureC: number;
  recordedAt: string;
};

export function publishWeatherReading(reading: WeatherReading): void {
  weatherFeed.publish(reading);
}

const seen = new WeakSet<object>();
```

## Reports an error

```ts
export type ErrorSourceInfo = object;

export function publishWeatherReading(reading: object): void {
  weatherFeed.publish(reading);
}
```

## Disable the rule

Place the applicable comment immediately above the line with the `object` type.

### ESLint

```ts
// eslint-disable-next-line slopguard/no-object-type
declare function publishLegacyReading(reading: object): void;
```

### Oxlint

```ts
// oxlint-disable-next-line slopguard/no-object-type
declare function publishLegacyReading(reading: object): void;
```

### Entire project

To disable the rule for a project, set `"slopguard/no-object-type": "off"` under `rules` in its lint config.
