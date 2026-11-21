# `slopguard/no-object-parameters`

Reports `object` as a function parameter type, including as a union member. Use a named domain type to declare which properties the function can use. At an untrusted boundary, accept `unknown`, validate it, and pass the validated value to the domain function.

## Reports an error

```ts
export function publishWeatherReading(reading: object): void {
  weatherFeed.publish(reading);
}
```

## Allowed

```ts
type WeatherReading = {
  stationId: string;
  temperatureC: number;
  recordedAt: string;
};

export function publishWeatherReading(reading: WeatherReading): void {
  weatherFeed.publish(reading);
}
```

## Disable the rule

Place the applicable comment immediately above the line with the parameter type.

### ESLint

```ts
// eslint-disable-next-line slopguard/no-object-parameters
declare function publishLegacyReading(reading: object): void;
```

### Oxlint

```ts
// oxlint-disable-next-line slopguard/no-object-parameters
declare function publishLegacyReading(reading: object): void;
```

### Entire project

To disable the rule for a project, set `"slopguard/no-object-parameters": "off"` under `rules` in its lint config.
