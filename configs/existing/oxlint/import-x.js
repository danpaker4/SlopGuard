import { importX } from 'eslint-plugin-import-x';
import preset from '../rules.json' with { type: 'json' };

const noRelativePackages = importX.rules['no-relative-packages'];

export default {
  rules: {
    'no-relative-packages': {
      ...noRelativePackages,
      create(context) {
        const settings = { ...preset.settings, ...context.settings };

        return noRelativePackages.create(Object.create(context, { settings: { value: settings } }));
      },
    },
  },
};
