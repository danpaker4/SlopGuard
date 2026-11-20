import preset from '../rules.json' with { type: 'json' };
import config from './config.json' with { type: 'json' };

export default {
  jsPlugins: config.jsPlugins,
  rules: preset.rules,
};
