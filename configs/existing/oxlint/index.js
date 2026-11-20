import { fileURLToPath } from 'node:url';
import preset from '../rules.json' with { type: 'json' };
import config from './config.json' with { type: 'json' };

export default {
  plugins: config.plugins,
  jsPlugins: config.jsPlugins.map(({ name, specifier }) => ({
    name,
    specifier: fileURLToPath(import.meta.resolve(specifier)),
  })),
  rules: { ...preset.rules, ...config.rules },
  overrides: config.overrides,
};
