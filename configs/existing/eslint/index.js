import stylistic from '@stylistic/eslint-plugin';
import preset from '../rules.json' with { type: 'json' };

export default [
  {
    name: 'slopguard/existing',
    plugins: { '@stylistic': stylistic },
    rules: preset.rules,
  },
];
