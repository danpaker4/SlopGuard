import stylistic from '@stylistic/eslint-plugin';
import typescript from '@typescript-eslint/eslint-plugin';
import typescriptParser from '@typescript-eslint/parser';
import { importX } from 'eslint-plugin-import-x';
import promise from 'eslint-plugin-promise';
import sonarjs from 'eslint-plugin-sonarjs';
import unusedImports from 'eslint-plugin-unused-imports';
import preset from '../rules.json' with { type: 'json' };

const importResolver = preset.settings['import-x/resolver'];
const { 'no-magic-numbers': magicNumbers, ...sharedRules } = preset.rules;

export default [
  {
    name: 'slopguard/existing',
    plugins: {
      '@stylistic': stylistic,
      '@typescript-eslint': typescript,
      'import-x': importX,
      promise,
      sonarjs,
      'unused-imports': unusedImports,
    },
    settings: {
      'import-x/extensions': importResolver.node.extensions,
      'import-x/resolver': importResolver,
    },
    rules: {
      ...sharedRules,
      'import-x/no-relative-packages': 'error',
      'no-magic-numbers': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-magic-numbers': magicNumbers,
      '@typescript-eslint/no-unused-vars': ['error', {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
      }],
    },
  },
  {
    name: 'slopguard/existing/typescript',
    files: ['**/*.{ts,tsx,mts,cts}'],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: { projectService: true },
    },
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/explicit-module-boundary-types': 'error',
      '@typescript-eslint/member-ordering': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-unsafe-type-assertion': 'error',
    },
  },
];
