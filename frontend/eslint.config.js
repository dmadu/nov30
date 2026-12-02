import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';

const SOURCE_FILES = ['src/**/*.{js,jsx}'];

export default [
  {
    ignores: ['dist/', 'node_modules/'],
  },
  {
    files: SOURCE_FILES,
    ...js.configs.recommended,
  },
  {
    files: SOURCE_FILES,
    ...react.configs.flat.recommended,
  },
  {
    files: SOURCE_FILES,
    ...react.configs.flat['jsx-runtime'],
  },
  {
    files: SOURCE_FILES,
    ...jsxA11y.flatConfigs.recommended,
  },
  {
    files: SOURCE_FILES,
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      'no-console': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react/prop-types': 'off',
    },
  },
];
