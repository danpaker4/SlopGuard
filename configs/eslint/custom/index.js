import slopguard from '../../../index.js';
import preset from '../../oxlint/custom/config.json' with { type: 'json' };

export default [
  {
    name: 'slopguard',
    plugins: { slopguard },
    rules: preset.rules,
  },
];
