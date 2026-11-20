import stylistic from '@stylistic/eslint-plugin';
import preset from '../../oxlint/existing/config.json' with { type: 'json' };

export default [
  {
    name: 'slopguard/existing',
    plugins: { '@stylistic': stylistic },
    rules: preset.rules,
  },
];
