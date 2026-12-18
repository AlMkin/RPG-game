import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';

const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

export default [
  {
    ignores: ['dist/**', 'dist-babel/**'],
  },
  ...compat.env({ browser: true, es2021: true, node: true }),
  ...compat.extends('airbnb-base'),
  {
    rules: {
      'no-restricted-syntax': ['error', 'LabeledStatement', 'WithStatement'],
      'import/no-extraneous-dependencies': ['error', {
        devDependencies: ['**/eslint.config.mjs', '**/webpack.config.js'],
        optionalDependencies: false,
      }],
    },
  },
  {
    files: ['src/js/Player.js', 'src/js/game.js'],
    rules: {
      'no-console': ['error', { allow: ['log'] }],
    },
  },
  {
    files: ['tests/**/*.test.js'],
    ...compat.env({ jest: true })[0],
  },
  {
    files: ['eslint.config.mjs'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
    },
  },
  {
    files: ['webpack.config.js'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'commonjs',
    },
  },
];
