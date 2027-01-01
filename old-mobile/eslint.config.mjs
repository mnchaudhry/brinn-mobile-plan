import constantsConventions from './eslint-local-rules/constants-conventions.mjs';
import hookOneFunction from './eslint-local-rules/hook-one-function.mjs';
import importOrder from './eslint-local-rules/import-order.mjs';
import maxLocalTypes from './eslint-local-rules/max-local-types.mjs';
import noDefaultExportTs from './eslint-local-rules/no-default-export-ts.mjs';
import noReexport from './eslint-local-rules/no-reexport.mjs';
import oneComponentPerFile from './eslint-local-rules/one-component-per-file.mjs';
import singleLineImports from './eslint-local-rules/single-line-imports.mjs';
import typesInTypesFile from './eslint-local-rules/types-in-types-file.mjs';
import typescriptEslint from '@typescript-eslint/eslint-plugin';
import expoConfig from 'eslint-config-expo/flat.js';
import { defineConfig } from 'eslint/config';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const appRoot = dirname(fileURLToPath(import.meta.url));

const brinnLocal = {
  rules: {
    'single-line-imports': singleLineImports,
    'types-in-types-file': typesInTypesFile,
    'max-local-types': maxLocalTypes,
    'constants-conventions': constantsConventions,
    'import-order': importOrder,
    'hook-one-function': hookOneFunction,
    'one-component-per-file': oneComponentPerFile,
    'no-default-export-ts': noDefaultExportTs,
    'no-reexport': noReexport,
  },
};

export default defineConfig([
  ...expoConfig,
  {
    ignores: ['dist/*', 'node_modules/**', 'eslint-local-rules/**'],
  },
  {
    settings: {
      'import/resolver': {
        typescript: {
          project: resolve(appRoot, 'tsconfig.json'),
        },
      },
    },
  },
  {
    plugins: {
      '@typescript-eslint': typescriptEslint,
      brinn: brinnLocal,
    },
    rules: {
      'no-unused-vars': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
      'brinn/single-line-imports': 'error',
      'brinn/types-in-types-file': 'error',
      'brinn/max-local-types': 'error',
      'brinn/constants-conventions': 'error',
      'brinn/import-order': 'error',
      'brinn/hook-one-function': 'error',
      'brinn/one-component-per-file': 'error',
      'brinn/no-default-export-ts': 'error',
      'brinn/no-reexport': 'error',
    },
  },
]);
