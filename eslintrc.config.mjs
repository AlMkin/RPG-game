import { readFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';

import { FlatCompat } from '@eslint/eslintrc';
import eslintJs from '@eslint/js';

const baseDirectory = fileURLToPath(new URL('.', import.meta.url));
const compat = new FlatCompat({ baseDirectory });
const ignoredDirectory = readFileSync(new URL('.eslintignore', import.meta.url), 'utf8').trim();

export default [
  { ignores: [`${ignoredDirectory}/`] },
  eslintJs.configs.recommended,
  ...compat.extends('airbnb-base'),
  {
    languageOptions: { ecmaVersion: 'latest' },
    rules: {
      'import/extensions': ['error', 'ignorePackages', { js: 'never', mjs: 'always' }],
    },
  },
  {
    files: ['*.config.mjs'],
    rules: {
      'import/no-extraneous-dependencies': ['error', { devDependencies: true }],
    },
  },
];
